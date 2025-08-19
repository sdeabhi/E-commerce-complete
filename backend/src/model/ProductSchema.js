const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  product_id: { type: String, required: true },
  description: { type: String, required: true },
  product_url: { type: String, required: true },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  brand: { type: String, required: true },
  tags: [{ type: String }],
  image: { type: String },
  secondary_images: [{ type: String }],
  price: { type: Number, required: true },
  discountPrice: { type: Number },
  isFeatured: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
  currency: { type: String, default: "IN" },

   // SEO Information (Optional)
   meta_title: { type: String },
   meta_keyword: { type: String },
   meta_description: { type: String },

  // Audit Fields
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});

module.exports = mongoose.model('Product', productSchema);
