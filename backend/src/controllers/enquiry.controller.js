const Enquiry = require('../models/Enquiry');
const Institution = require('../models/Institution');
const Vendor = require('../models/Vendor');

exports.createEnquiry = async (req, res) => {
  try {
    const { vendorId, message, studentCount, mealTypes, budgetPerDay, startDate } = req.body;

    const vendor = await Vendor.findById(vendorId);
    if (!vendor) return res.status(404).json({ message: 'Vendor not found' });

    const enquiry = new Enquiry({
      vendorId,
      institutionId: req.user.profileId,
      message,
      studentCount,
      mealTypes,
      budgetPerDay,
      startDate
    });

    await enquiry.save();
    res.status(201).json(enquiry);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getEnquiryById = async (req, res) => {
  try {
    const enquiry = await Enquiry.findById(req.params.id)
      .populate('vendorId', 'businessName slug')
      .populate('institutionId', 'name type phone');

    if (!enquiry) return res.status(404).json({ message: 'Enquiry not found' });

    // Check permissions
    if (
      enquiry.vendorId._id.toString() !== req.user.profileId.toString() &&
      enquiry.institutionId._id.toString() !== req.user.profileId.toString()
    ) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    res.json(enquiry);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
