const mongoose = require('mongoose');

const institutionSchema = new mongoose.Schema({
  userId:        { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name:          { type: String, required: true },
  type:          { type: String, enum: ['hostel', 'pg', 'college', 'company', 'other'] },
  address:       { type: String, required: true },
  location: {
    type:        { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number] },                   // [lng, lat]
  },
  studentCount:  { type: Number },
  phone:         { type: String },
  website:       { type: String },
  logo:          { type: String },                     // Cloudinary URL
  savedVendors:  [{ type: mongoose.Schema.Types.ObjectId, ref: 'Vendor' }],
}, { timestamps: true });

institutionSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Institution', institutionSchema);
