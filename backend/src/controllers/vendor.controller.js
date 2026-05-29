const Vendor = require('../models/Vendor');
const Enquiry = require('../models/Enquiry');

function haversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180) * Math.cos(lat2*Math.PI/180) * Math.sin(dLng/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

exports.getNearbyVendors = async (req, res) => {
  try {
    const { lat, lng, radiusKm = 10, cuisine, isVeg, page = 1, limit = 12 } = req.query;

    if (!lat || !lng) return res.status(400).json({ message: 'lat and lng are required' });

    const filter = {
      isProfileComplete: true,
      location: {
        $near: {
          $geometry: { type: 'Point', coordinates: [parseFloat(lng), parseFloat(lat)] },
          $maxDistance: parseFloat(radiusKm) * 1000,  // metres
        },
      },
    };

    if (cuisine) filter.cuisineTypes = { $in: [cuisine] };
    if (isVeg === 'true') filter.isVeg = true;

    const vendors = await Vendor.find(filter)
      .select('businessName slug address location cuisineTypes isVeg mealTypes capacityMin capacityMax pricePerStudentDay avgRating totalReviews photos trialAvailable isVerified')
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const vendorsWithDistance = vendors.map(v => {
      const [vLng, vLat] = v.location.coordinates;
      const dist = haversineKm(parseFloat(lat), parseFloat(lng), vLat, vLng);
      return { ...v.toObject(), distanceKm: dist.toFixed(1) };
    });

    res.json({ vendors: vendorsWithDistance, page, radiusKm });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getVendorBySlug = async (req, res) => {
  try {
    const vendor = await Vendor.findOne({ slug: req.params.slug });
    if (!vendor) return res.status(404).json({ message: 'Vendor not found' });
    res.json(vendor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const vendor = await Vendor.findById(req.user.profileId);
    if (!vendor) return res.status(404).json({ message: 'Profile not found' });
    res.json(vendor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    // If updating address & lat/lng
    if (req.body.lat && req.body.lng) {
      req.body.location = {
        type: 'Point',
        coordinates: [parseFloat(req.body.lng), parseFloat(req.body.lat)]
      };
      delete req.body.lat;
      delete req.body.lng;
    }
    const vendor = await Vendor.findByIdAndUpdate(req.user.profileId, req.body, { new: true });
    
    // Check if profile is complete (basic validation)
    if (vendor.address && vendor.location && vendor.location.coordinates.length === 2 && vendor.pricePerStudentDay?.min) {
      vendor.isProfileComplete = true;
      await vendor.save();
    }
    
    res.json(vendor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.uploadPhotos = async (req, res) => {
  try {
    const vendor = await Vendor.findById(req.user.profileId);
    const newPhotos = req.files.map(f => f.path);
    vendor.photos = [...vendor.photos, ...newPhotos].slice(0, 6);
    await vendor.save();
    res.json({ photos: vendor.photos });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deletePhoto = async (req, res) => {
  // Simplistic for MVP: just remove string
  try {
    const vendor = await Vendor.findById(req.user.profileId);
    vendor.photos = vendor.photos.filter((p, index) => index.toString() !== req.params.photoId);
    await vendor.save();
    res.json({ photos: vendor.photos });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateMenu = async (req, res) => {
  try {
    const vendor = await Vendor.findByIdAndUpdate(req.user.profileId, { weeklyMenu: req.body.weeklyMenu }, { new: true });
    res.json(vendor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getLeads = async (req, res) => {
  try {
    const leads = await Enquiry.find({ vendorId: req.user.profileId }).populate('institutionId', 'name type phone');
    res.json(leads);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.replyToLead = async (req, res) => {
  try {
    const lead = await Enquiry.findById(req.params.id);
    if (!lead || lead.vendorId.toString() !== req.user.profileId.toString()) {
      return res.status(404).json({ message: 'Enquiry not found' });
    }
    lead.vendorReply = req.body.reply;
    lead.status = 'replied';
    lead.repliedAt = new Date();
    await lead.save();
    res.json(lead);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
