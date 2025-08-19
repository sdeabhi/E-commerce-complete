const mongoose = require('mongoose');


// Define the User schema (Modified to Reference Address and Wishlist)
const userSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, unique: true },
    password: { type: String, required: true },
  
    isVerified: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    role: { type: String, default: "customer" },
    signupDate: { type: Date, default: Date.now },
  
    // Reference to Address Schema (Array of references)
    addresses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Address' }],
  
    // Reference to Order Schema (Array of references)
    orderHistory: [{ type: mongoose.Schema.Types.ObjectId, ref: "Order" }],
    
    // Reference to Wishlist Schema
    wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Wishlist' }],
  
    // Cart Information (Array of Cart Items)
    cart: [{
      productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      quantity: { type: Number, default: 1 }
    }],
    
    newsletterSubscribed: { type: Boolean, default: false },
  
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date }
  });
  
  module.exports = mongoose.model('User', userSchema);