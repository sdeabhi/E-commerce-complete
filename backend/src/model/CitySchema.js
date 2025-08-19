const mongoose = require('mongoose');

const citySchema = new mongoose.Schema({
  name: { type: String, required: true },
  state: { type: String, required: true },
  country: { type: String, default: "India" },
  
  // Optional: Can store multiple pin codes associated with the city
  pincode: [{ type: String }],

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date }
});

module.exports = mongoose.model('City', citySchema);
