const express = require('express');
const router = express.Router();
const enquiryController = require('../controllers/enquiry.controller');
const authMiddleware = require('../middleware/auth');
const requireRole = require('../middleware/requireRole');

router.use(authMiddleware);

router.post('/', requireRole('institution'), enquiryController.createEnquiry);
router.get('/:id', enquiryController.getEnquiryById);

module.exports = router;
