const mongoose = require('mongoose');

const stateSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  abbreviation: { type: String },
  country: { type: String, required: true, default: "India" },

  region: { type: String },
  population: { type: Number },
  areaInSqKm: { type: Number },

  isServiceable: { type: Boolean, default: true },
  taxRate: { type: Number },

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date }
});

module.exports = mongoose.model('State', stateSchema);
