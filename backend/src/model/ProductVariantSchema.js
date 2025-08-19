const mongoose = require('mongoose');

const productVariantSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    attributes: [{  // Link to Attribute schema
      attribute: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Attribute',
        required: true,
      },
      value: { type: String, required: true },  // E.g., 'Red' for the 'Color' attribute
    }],
    sku: {
      type: String,
      required: true,
      unique: true,   
    },
    short_description: { type: String },
    long_description: { type: String },
    price: { type: Number, required: true },
    discount: { type: Number },
    tax: { type: Number },
    selling_price: { type: Number },
    gst: { type: Number },
    weight: { type: Number, default: 0 },
    image: { type: String },
    secondary_images: [{ type: String }],
    isActive: { type: Boolean, default: true },
    quantity: { type: Number, default: 0 },
    soldCount: { type: Number, default: 0 },
    isAvailable: { type: Boolean, default: function () { return this.quantity > 0; } },
    originalPrice: { type: Number, default: function () { return this.price; } },
    discountPercentage: { type: Number, default: 0 },
    saleStartDate: { type: Date, default: null },
    saleEndDate: { type: Date, default: null },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ProductVariant', productVariantSchema);
