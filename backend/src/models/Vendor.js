const mongoose = require('mongoose');

const vendorSchema = new mongoose.Schema({
  userId:              { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  businessName:        { type: String, required: true },
  slug:                { type: String, unique: true },  // auto-generated from businessName
  description:         { type: String },
  address:             { type: String, required: true }, // human-readable address
  location: {                                            // ← GEO POINT for proximity search
    type:        { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], required: true },    // [longitude, latitude]
  },
  serviceRadiusKm:     { type: Number, default: 10 },
  cuisineTypes:        [{ type: String }],               // ['North Indian', 'South Indian', 'Jain']
  isVeg:               { type: Boolean, default: true },
  mealTypes:           [{ type: String }],               // ['Breakfast', 'Lunch', 'Dinner']
  capacityMin:         { type: Number, default: 10 },
  capacityMax:         { type: Number, default: 500 },
  pricePerStudentDay:  { min: Number, max: Number },
  photos:              [{ type: String }],               // Cloudinary URLs
  fssaiNumber:         { type: String },
  yearsOfExperience:   { type: Number, default: 0 },
  phone:               { type: String },
  avgRating:           { type: Number, default: 0 },
  totalReviews:        { type: Number, default: 0 },
  isVerified:          { type: Boolean, default: false },
  trialAvailable:      { type: Boolean, default: false },
  isProfileComplete:   { type: Boolean, default: false },
  weeklyMenu: [{
    day:   { type: String },  // 'Monday', 'Tuesday', etc.
    meals: [{
      type:    { type: String },  // 'Breakfast', 'Lunch', 'Dinner'
      dishes:  [{ name: String, isVeg: Boolean }],
    }]
  }],
}, { timestamps: true });

vendorSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Vendor', vendorSchema);
