const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name:         { type: String, required: true, trim: true },
  email:        { type: String, required: true, unique: true, lowercase: true },
  password:     { type: String, required: true },   // bcrypt hashed
  role:         { type: String, enum: ['vendor', 'institution'], required: true },
  profileId:    { type: mongoose.Schema.Types.ObjectId, refPath: 'role' }, // polymorphic
  refreshToken: { type: String, default: null },    // hashed, for rotation
  isActive:     { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
