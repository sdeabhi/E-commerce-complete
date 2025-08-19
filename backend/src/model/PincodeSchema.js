const mongoose = require('mongoose');

const pincodeSchema = new mongoose.Schema({
  pincode: { type: String, required: true, unique: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  country: { type: String, default: "India" },

  region: { type: String },
  area: { type: String },

  isServiceable: { type: Boolean, default: true },
  serviceType: [{ type: String }], // e.g., ['Delivery', 'Pickup', 'COD']

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date }
});

module.exports = mongoose.model('Pincode', pincodeSchema);
