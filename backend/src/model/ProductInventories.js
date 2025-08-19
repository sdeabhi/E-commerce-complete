const mongoose = require('mongoose');

const productInventorySchema = new mongoose.Schema({
  variant: { type: mongoose.Schema.Types.ObjectId, ref: 'ProductVariant', required: true },
  quantity: { type: Number, required: true },
  locations: [{  // Multiple locations for stock
    location: { type: String, required: true },  // Warehouse or store location
    stock: { type: Number, required: true },
  }],
  restockDate: { type: Date },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ProductInventory', productInventorySchema);
