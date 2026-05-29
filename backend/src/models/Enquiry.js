const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema({
  vendorId:      { type: mongoose.Schema.Types.ObjectId, ref: 'Vendor', required: true },
  institutionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Institution', required: true },
  message:       { type: String, required: true, maxlength: 1000 },
  studentCount:  { type: Number },
  mealTypes:     [{ type: String }],
  budgetPerDay:  { type: Number },
  startDate:     { type: Date },
  status:        { type: String, enum: ['pending', 'replied', 'closed'], default: 'pending' },
  vendorReply:   { type: String },
  repliedAt:     { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('Enquiry', enquirySchema);
