const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// ReturnType Schema with additional fields for managing returns
const ReturnTypeSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      enum: ['Refund', 'Exchange', 'Store Credit'], // Enum restricts the possible values
      unique: true, // Ensuring the return type name is unique
    },
    description: {
      type: String,
      trim: true,
      maxlength: 500, // Optional: Max length for description
    },
    isActive: {
      type: Boolean,
      default: true, // Return types are active by default
    },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected', 'Cancelled'], // Current status of the return
      default: 'Pending', // Default status is 'Pending'
    },
    cancellationRequested: {
      type: Boolean,
      default: false, // Default to false unless the user requests cancellation
    },
    cancellationDate: {
      type: Date,
      default: null, // Will be set if cancellation is requested
    },
    returnInitiatedDate: {
      type: Date,
      default: Date.now, // Automatically set when the return is initiated
    },
    resolvedDate: {
      type: Date,
      default: null, // Will be set when the return is resolved (approved/rejected)
    },
    reason: {
      type: String,
      enum: ['Defective Item', 'Wrong Item', 'No Longer Needed', 'Other'], // Possible reasons for return
      default: 'Other', // Default reason is 'Other'
    },
    refundAmount: {
      type: Number,
      default: 0, // Default refund amount is 0
    },
    comments: {
      type: String,
      trim: true,
      maxlength: 500, // Optional comments
    },
    processedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User', // Reference to the user who processed the return (e.g., admin or support staff)
      default: null, // Initially null, set once processed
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
  { timestamps: true } // Automatically adds createdAt and updatedAt fields
);

// Model for the ReturnType Schema
const ReturnType = mongoose.model('ReturnType', ReturnTypeSchema);

module.exports = ReturnType;
