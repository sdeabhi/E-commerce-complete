/**
 * BannerSchema.js
 * @description :: Model for the Attribute database collection
 */

const mongoose = require("mongoose");
const mongoosePaginate = require("mongoose-paginate-v2");
const aggregatePaginate = require("mongoose-aggregate-paginate-v2");
// const idValidator = require("mongoose-id-validator");

const Schema = mongoose.Schema;

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  image: { type: String },
  parentCategory: { type: Schema.Types.ObjectId, ref: 'Category' },

  // Active status and featured flag
  isActive: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
  isDeleted: { type: Boolean, default: false },

  cat_id: {type: String},
  sort_no: {type: String},
  
  // SEO Information (Optional)
  meta_title: { type: String },
  meta_keyword: { type: String },
  meta_description: { type: String },
  
  children: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date }
});


// Add plugins
categorySchema.plugin(mongoosePaginate);
categorySchema.plugin(aggregatePaginate);
// categorySchema.plugin(idValidator);

module.exports = mongoose.model('Category', categorySchema);
