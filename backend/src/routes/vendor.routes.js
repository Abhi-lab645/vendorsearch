const express = require('express');
const router = express.Router();
const vendorController = require('../controllers/vendor.controller');
const authMiddleware = require('../middleware/auth');
const requireRole = require('../middleware/requireRole');
const upload = require('../utils/cloudinary');

router.get('/nearby', vendorController.getNearbyVendors);
router.get('/:slug', vendorController.getVendorBySlug);

router.get('/me/profile', authMiddleware, requireRole('vendor'), vendorController.getProfile);
router.put('/me/profile', authMiddleware, requireRole('vendor'), vendorController.updateProfile);
router.post('/me/photos', authMiddleware, requireRole('vendor'), upload.array('photos', 6), vendorController.uploadPhotos);
router.delete('/me/photos/:photoId', authMiddleware, requireRole('vendor'), vendorController.deletePhoto);
router.put('/me/menu', authMiddleware, requireRole('vendor'), vendorController.updateMenu);
router.get('/me/leads', authMiddleware, requireRole('vendor'), vendorController.getLeads);
router.put('/me/leads/:id/reply', authMiddleware, requireRole('vendor'), vendorController.replyToLead);

module.exports = router;
