const Institution = require('../models/Institution');
const Enquiry = require('../models/Enquiry');
const User = require('../models/User');

exports.getProfile = async (req, res) => {
  try {
    const institution = await Institution.findById(req.user.profileId).populate('savedVendors', 'businessName slug avgRating photos cuisineTypes isVeg');
    if (!institution) return res.status(404).json({ message: 'Profile not found' });
    res.json(institution);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    if (req.body.lat && req.body.lng) {
      req.body.location = {
        type: 'Point',
        coordinates: [parseFloat(req.body.lng), parseFloat(req.body.lat)]
      };
      delete req.body.lat;
      delete req.body.lng;
    }
    const institution = await Institution.findByIdAndUpdate(req.user.profileId, req.body, { new: true });
    res.json(institution);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.toggleSaveVendor = async (req, res) => {
  try {
    const institution = await Institution.findById(req.user.profileId);
    if (!institution) return res.status(404).json({ message: 'Profile not found' });

    const vendorId = req.params.vendorId;
    const index = institution.savedVendors.indexOf(vendorId);

    if (index === -1) {
      institution.savedVendors.push(vendorId);
    } else {
      institution.savedVendors.splice(index, 1);
    }

    await institution.save();
    res.json({ savedVendors: institution.savedVendors });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getSavedVendors = async (req, res) => {
  try {
    const institution = await Institution.findById(req.user.profileId).populate('savedVendors');
    res.json(institution.savedVendors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.find({ institutionId: req.user.profileId }).populate('vendorId', 'businessName slug photos');
    res.json(enquiries);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
