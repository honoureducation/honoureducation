const mongoose = require('mongoose');
const Resource = require('../models/Resource');
const files = require('../utils/resourceFiles');

const { httpError } = files;

const handle = (fn) => async (req, res) => {
  try {
    await fn(req, res);
  } catch (err) {
    if (res.headersSent || res.destroyed) return;
    if (err.name === 'ValidationError') {
      res.status(400).json({ message: Object.values(err.errors).map((e) => e.message).join(', ') });
      return;
    }
    if (!err.status) console.error('[resources]', err);
    res.status(err.status || 500).json({ message: err.status ? err.message : 'Something went wrong' });
  }
};

const toObjectId = (value, message = 'Resource not found') => {
  if (!/^[a-f0-9]{24}$/i.test(String(value))) throw httpError(404, message);
  return new mongoose.Types.ObjectId(String(value));
};

const findResource = async (id, filter = {}) => {
  const r = await Resource.findOne({ _id: toObjectId(id), deletedAt: null, ...filter });
  if (!r) throw httpError(404, 'Resource not found');
  return r;
};

const publicView = (r) => ({
  _id: r._id,
  title: r.title,
  description: r.description,
  category: r.category,
  level: r.level,
  featured: r.featured,
  createdAt: r.createdAt,
  updatedAt: r.updatedAt,
  file: {
    name: r.file.name,
    ext: r.file.ext,
    size: r.file.size,
    staticPath: r.file.staticPath || null,
    version: r.file.id || null, // changes when the file is replaced, so caches refresh
  },
});
const adminView = (r) => ({ ...publicView(r), status: r.status });

const FIELDS = ['title', 'description', 'category', 'level'];
const applyFields = (resource, body) => {
  for (const f of FIELDS) {
    if (body[f] === undefined) continue;
    if (typeof body[f] !== 'string') throw httpError(400, `Invalid ${f}`);
    resource[f] = body[f];
  }
  if (!resource.level) resource.level = 'All Levels';
  if (body.featured !== undefined) resource.featured = body.featured === true;
  if (body.status !== undefined) {
    if (!['draft', 'published'].includes(body.status)) throw httpError(400, 'Invalid status');
    resource.status = body.status;
  }
};

const getUpload = async (fileId) => {
  const file = await files.findUnclaimed(toObjectId(fileId, 'Upload not found'));
  if (!file) throw httpError(400, 'Upload not found or expired. Please upload the file again.');
  return file;
};

// ── Public ──────────────────────────────────────────────────────────────────
exports.list = handle(async (req, res) => {
  const rows = await Resource.find({ status: 'published', deletedAt: null }).sort({ createdAt: -1, _id: 1 }).lean();
  res.json({ resources: rows.map(publicView) });
});

exports.file = handle(async (req, res) => {
  const r = await findResource(req.params.id, { status: 'published' });
  if (!r.file.id) throw httpError(404, 'File not found');
  await files.send(req, res, r.file, { download: req.query.download === '1', cache: 'public, max-age=300' });
});

// ── Admin ───────────────────────────────────────────────────────────────────
exports.adminList = handle(async (req, res) => {
  const rows = await Resource.find({ deletedAt: null }).sort({ createdAt: -1, _id: 1 }).lean();
  res.json({
    resources: rows.map(adminView),
    limits: { maxBytes: files.MAX_FILE_BYTES, extensions: Object.keys(files.FILE_TYPES) },
  });
});

exports.adminFile = handle(async (req, res) => {
  const r = await findResource(req.params.id);
  if (!r.file.id) throw httpError(404, 'File not found');
  await files.send(req, res, r.file);
});

exports.upload = handle(async (req, res) => {
  files.removeStale().catch((e) => console.error('[resources] cleanup failed:', e.message));
  const saved = await files.save(req, req.query.name);
  res.status(201).json({ file: saved });
});

exports.create = handle(async (req, res) => {
  if (!req.body.fileId) throw httpError(400, 'Please choose a file');
  const file = await getUpload(req.body.fileId);
  const resource = new Resource({ createdBy: req.userId, file });
  applyFields(resource, req.body);
  await resource.save();
  await files.claim(file.id);
  res.status(201).json({ resource: adminView(resource) });
});

exports.update = handle(async (req, res) => {
  const resource = await findResource(req.params.id);
  const oldFileId = resource.file.id;
  applyFields(resource, req.body);
  const file = req.body.fileId ? await getUpload(req.body.fileId) : null;
  if (file) resource.file = file; // replaces the whole sub-document, including staticPath
  await resource.save();
  if (file) {
    await files.claim(file.id);
    await files.remove(oldFileId);
  }
  res.json({ resource: adminView(resource) });
});

exports.remove = handle(async (req, res) => {
  const resource = await findResource(req.params.id);
  const fileId = resource.file.id;
  if (resource.builtInKey) {
    await Resource.updateOne({ _id: resource._id }, { $set: { deletedAt: new Date(), status: 'draft' } });
  } else {
    await resource.deleteOne();
  }
  await files.remove(fileId);
  res.json({ message: 'Resource deleted' });
});
