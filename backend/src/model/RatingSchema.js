const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Rating Schema
const RatingSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User', // Reference to the User collection
      required: true,
    },
    productId: {
      type: Schema.Types.ObjectId,
      ref: 'Product', // Reference to the Product collection
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1, // Min rating value (e.g., 1 star)
      max: 5, // Max rating value (e.g., 5 stars)
    },
    review: {
      type: String,
      trim: true,
      maxlength: 1000, // Optional: Maximum length for the review text
    },
    isVerifiedPurchase: {
      type: Boolean,
      default: false, // Optional: True if the user purchased the product
    },
    helpfulCount: {
      type: Number,
      default: 0, // Optional: Track how many users found the review helpful
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Model for the Rating Schema
const Rating = mongoose.model('Rating', RatingSchema);

module.exports = Rating;
