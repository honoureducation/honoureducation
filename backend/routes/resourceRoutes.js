const express = require('express');
const resources = require('../controllers/resourceController');
const { authenticateToken, requirePlatformAdmin } = require('../middleware/auth');

const router = express.Router();

// Admin (platform admins only: these files are published on the public website)
const admin = express.Router();
admin.use(authenticateToken, requirePlatformAdmin);
admin.get('/', resources.adminList);
admin.post('/', resources.create);
admin.post('/files', resources.upload); // raw file body (application/octet-stream)
admin.get('/:id/file', resources.adminFile);
admin.put('/:id', resources.update);
admin.delete('/:id', resources.remove);
router.use('/admin', admin);

// Public
router.get('/', resources.list);
router.get('/:id/file', resources.file);

module.exports = router;
