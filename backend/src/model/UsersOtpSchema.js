const mongoose = require('mongoose');

const usersOtpSchema = new mongoose.Schema({
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', // Reference to the User model
    required: true 
  },
  otp: { 
    type: String, 
    required: true, 
    minlength: 6, 
    maxlength: 6, 
    match: /^[0-9]{6}$/ // Ensure the OTP is 6 digits long
  },
  expiresAt: { 
    type: Date, 
    required: true 
  },
  isVerified: { 
    type: Boolean, 
    default: false 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
  updatedAt: { 
    type: Date, 
    default: Date.now 
  },
  type: { 
    type: String, 
    required: true, 
    enum: ['registration', 'password-reset', 'email-change', 'two-factor'] 
  }
});

// Middleware to automatically set updatedAt field
usersOtpSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('UsersOtp', usersOtpSchema);
