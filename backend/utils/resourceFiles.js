// GridFS storage for resource files.
const mongoose = require('mongoose');
const { Transform } = require('stream');
const { pipeline } = require('stream/promises');

const BUCKET = 'resource_files';
const MAX_FILE_BYTES = 50 * 1024 * 1024;
const UNCLAIMED_TTL_MS = 24 * 60 * 60 * 1000;

// Allowed types. The MIME type always comes from this table, never from the browser,
// so an upload can not be served as HTML or script.
const FILE_TYPES = {
  pdf: { mime: 'application/pdf', inline: true },
  png: { mime: 'image/png', inline: true },
  jpg: { mime: 'image/jpeg', inline: true },
  jpeg: { mime: 'image/jpeg', inline: true },
  webp: { mime: 'image/webp', inline: true },
  mp3: { mime: 'audio/mpeg', inline: true },
  mp4: { mime: 'video/mp4', inline: true },
  doc: { mime: 'application/msword' },
  docx: { mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' },
  ppt: { mime: 'application/vnd.ms-powerpoint' },
  pptx: { mime: 'application/vnd.openxmlformats-officedocument.presentationml.presentation' },
  xls: { mime: 'application/vnd.ms-excel' },
  xlsx: { mime: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' },
  zip: { mime: 'application/zip' },
};

const httpError = (status, message) => Object.assign(new Error(message), { status });
const bucket = () => new mongoose.mongo.GridFSBucket(mongoose.connection.db, { bucketName: BUCKET });
const filesCollection = () => mongoose.connection.db.collection(`${BUCKET}.files`);
const chunksCollection = () => mongoose.connection.db.collection(`${BUCKET}.chunks`);

const extensionOf = (name) => {
  const m = /\.([a-z0-9]+)$/i.exec(String(name || ''));
  return m ? m[1].toLowerCase() : '';
};

const remove = async (id) => {
  if (!id) return;
  await Promise.all([filesCollection().deleteOne({ _id: id }), chunksCollection().deleteMany({ files_id: id })]);
};

// Streams a request body into GridFS. The file stays "unclaimed" until a resource uses it.
const save = async (req, rawName) => {
  const name = String(rawName || '').replace(/[\\/\u0000-\u001f]/g, ' ').trim().slice(-180);
  const ext = extensionOf(name);
  if (!Object.prototype.hasOwnProperty.call(FILE_TYPES, ext)) {
    throw httpError(400, `File type not supported. Use: ${Object.keys(FILE_TYPES).join(', ')}`);
  }
  const tooLarge = () => httpError(413, `File is too large. The limit is ${MAX_FILE_BYTES / 1024 / 1024} MB.`);
  if (Number(req.headers['content-length']) > MAX_FILE_BYTES) throw tooLarge();

  let size = 0;
  const limiter = new Transform({
    transform(chunk, enc, cb) {
      size += chunk.length;
      cb(size > MAX_FILE_BYTES ? tooLarge() : null, chunk);
    },
  });
  const upload = bucket().openUploadStream(name, { metadata: { ext, claimed: false } });
  try {
    await pipeline(req, limiter, upload);
    if (!size) throw httpError(400, 'The file is empty');
  } catch (err) {
    await remove(upload.id).catch(() => {});
    throw err;
  }
  return { id: upload.id, name, ext, size };
};

const findUnclaimed = async (id) => {
  const f = await filesCollection().findOne({ _id: id, 'metadata.claimed': false });
  return f && { id: f._id, name: f.filename, ext: f.metadata.ext, size: f.length };
};

const claim = (id) => filesCollection().updateOne({ _id: id }, { $set: { 'metadata.claimed': true } });

// Uploads that were never attached to a resource (e.g. the admin closed the form).
const removeStale = async () => {
  const stale = await filesCollection()
    .find({ 'metadata.claimed': false, uploadDate: { $lt: new Date(Date.now() - UNCLAIMED_TTL_MS) } })
    .project({ _id: 1 })
    .toArray();
  for (const f of stale) await remove(f._id);
};

const parseRange = (header, size) => {
  const m = /^bytes=(\d*)-(\d*)$/.exec(header || '');
  if (!m || (!m[1] && !m[2])) return null; // no range, or one we do not support: send everything
  let start;
  let end = size - 1;
  if (!m[1]) start = Math.max(0, size - Number(m[2]));
  else {
    start = Number(m[1]);
    if (m[2]) end = Math.min(end, Number(m[2]));
  }
  return start > end || start >= size ? 'invalid' : { start, end };
};

const send = async (req, res, file, { download = false, cache = 'private, no-store' } = {}) => {
  const stored = await filesCollection().findOne({ _id: file.id });
  if (!stored) throw httpError(404, 'File not found');
  const type = FILE_TYPES[file.ext] || { mime: 'application/octet-stream' };
  const asciiName = file.name.replace(/[^\x20-\x7e]|["\\]/g, '_');
  res.set({
    'Content-Type': type.mime,
    'Content-Disposition': `${type.inline && !download ? 'inline' : 'attachment'}; filename="${asciiName}"; filename*=UTF-8''${encodeURIComponent(file.name)}`,
    'X-Content-Type-Options': 'nosniff',
    'Accept-Ranges': 'bytes',
    'Cache-Control': cache,
  });

  const range = parseRange(req.headers.range, stored.length);
  if (range === 'invalid') return res.status(416).set('Content-Range', `bytes */${stored.length}`).end();
  const { start, end } = range || { start: 0, end: stored.length - 1 };
  if (range) res.status(206).set('Content-Range', `bytes ${start}-${end}/${stored.length}`);
  res.set('Content-Length', String(end - start + 1));
  if (req.method === 'HEAD') return res.end();
  try {
    await pipeline(bucket().openDownloadStream(file.id, { start, end: end + 1 }), res);
  } catch (err) {
    // Visitors closing the tab mid-download is normal.
    if (err.code !== 'ERR_STREAM_PREMATURE_CLOSE') console.error('[resources] download failed:', err.message);
    res.destroy();
  }
};

module.exports = { FILE_TYPES, MAX_FILE_BYTES, httpError, save, send, remove, claim, findUnclaimed, removeStale };
