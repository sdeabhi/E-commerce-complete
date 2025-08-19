const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
  name: { type: String, required: true },
  designation: { type: String },
  company: { type: String },

  feedback: { type: String, required: true },
  rating: { type: Number, min: 1, max: 5 },

  isApproved: { type: Boolean, default: false },
  displayOrder: { type: Number },

  imageUrl: { type: String },

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date }
});

module.exports = mongoose.model('Testimonial', testimonialSchema);
