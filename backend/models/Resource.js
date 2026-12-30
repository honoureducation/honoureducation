const mongoose = require('mongoose');

// Public teaching resources shown on /resources and managed from the admin panel.
// Uploaded files live in GridFS (bucket "resource_files"), not on the server disk,
// because Render wipes the disk on every deploy.
const resourceSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Title is required'], trim: true, maxlength: 140 },
    description: { type: String, trim: true, maxlength: 600, default: '' },
    category: { type: String, required: [true, 'Category is required'], trim: true, maxlength: 60 },
    level: { type: String, trim: true, maxlength: 40, default: 'All Levels' },
    status: { type: String, enum: ['draft', 'published'], default: 'draft' },
    featured: { type: Boolean, default: false },
    file: {
      id: { type: mongoose.Schema.Types.ObjectId }, // GridFS file
      staticPath: { type: String }, // file shipped with the frontend (starter resources)
      name: { type: String },
      ext: { type: String },
      size: { type: Number },
    },
    // Starter resources are inserted once by key. Deleting one only sets deletedAt,
    // so it is not inserted again on the next server start.
    builtInKey: { type: String },
    deletedAt: { type: Date, default: null },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);
resourceSchema.index({ status: 1, deletedAt: 1, createdAt: -1 });
resourceSchema.index(
  { builtInKey: 1 },
  { unique: true, partialFilterExpression: { builtInKey: { $type: 'string' } } }
);

module.exports = mongoose.model('Resource', resourceSchema);
