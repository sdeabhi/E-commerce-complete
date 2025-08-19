const mongoose = require('mongoose');

const promocodeSchema = new mongoose.Schema({
  code: {
    type: String,
    required: true,
    unique: true, // Ensure each code is unique
  },
  discountType: {
    type: String,
    enum: ['flat', 'percentage'], // flat = fixed amount, percentage = % of order value
    required: true,
  },
  discountValue: {
    type: Number,
    required: true,
    min: 0, // Discount value must be positive
  },
  minOrderAmount: {
    type: Number,
    default: 0, // Minimum order amount (optional, default is 0, no minimum)
  },
  expiryDate: {
    type: Date,
    required: true,
  },
  usageLimit: {
    type: Number,
    default: 0, // Set to 0 if no limit
  },
  usedCount: {
    type: Number,
    default: 0, // Tracks how many times the promo code has been used
  },
  isActive: {
    type: Boolean,
    default: true, // The promo code is active by default
  },
  userRestrictions: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Array of user IDs who can or cannot use the promo code
  }],
  applicableTo: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category', // Reference to the categories this promo code is valid for (optional)
  }],
}, {
  timestamps: true, // Automatically adds createdAt and updatedAt fields
});

// Middleware to check if promo code has expired or is overused
promocodeSchema.pre('save', function(next) {
  // If expiry date is in the past, set the promo code as inactive
  if (this.expiryDate < Date.now()) {
    this.isActive = false;
  }

  // Ensure usage limit is not exceeded
  if (this.usageLimit > 0 && this.usedCount >= this.usageLimit) {
    this.isActive = false;
  }

  next();
});

module.exports = mongoose.model('Promocode', promocodeSchema);
