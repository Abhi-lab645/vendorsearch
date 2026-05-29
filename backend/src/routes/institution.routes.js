const express = require('express');
const router = express.Router();
const institutionController = require('../controllers/institution.controller');
const authMiddleware = require('../middleware/auth');
const requireRole = require('../middleware/requireRole');

router.use(authMiddleware, requireRole('institution'));

router.get('/me/profile', institutionController.getProfile);
router.put('/me/profile', institutionController.updateProfile);
router.post('/me/save/:vendorId', institutionController.toggleSaveVendor);
router.get('/me/saved', institutionController.getSavedVendors);
router.get('/me/enquiries', institutionController.getEnquiries);

module.exports = router;
