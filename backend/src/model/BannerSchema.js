/**
 * BannerSchema.js
 * @description :: Model for the Attribute database collection
 */

const mongoose = require("mongoose");
const mongoosePaginate = require("mongoose-paginate-v2");
const aggregatePaginate = require("mongoose-aggregate-paginate-v2");
// const idValidator = require("mongoose-id-validator");

const bannerSchema = new mongoose.Schema({
  title: { type: String, required: true },
  image: { type: String, required: true },
  altText: { type: String },
  description: { type: String },

  linkType: { 
    type: String, 
    enum: ['Product', 'Category', 'External', 'None'], 
    default: 'None' 
  },
  linkUrl: { type: String },
  targetPage: { 
    type: String, 
    enum: ['Home', 'CategoryPage', 'ProductPage', 'PromotionsPage'] 
  },
  
  isActive: { type: Boolean, default: true },
  displayOrder: { type: Number },
  startDate: { type: Date },
  endDate: { type: Date },
  displayFrequency: { 
    type: String, 
    enum: ['Always', 'OncePerSession', 'Daily', 'Weekly'], 
    default: 'Always' 
  },

  clicks: { type: Number, default: 0 },

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
  updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' }
});

// Add plugins
bannerSchema.plugin(mongoosePaginate);
bannerSchema.plugin(aggregatePaginate);
// bannerSchema.plugin(idValidator);

// Pre-save hook to update `clickThroughRate` whenever `clicks` or `views` are modified
bannerSchema.pre('save', function(next) {
  if (this.views > 0) {
    this.clickThroughRate = (this.clicks / this.views) * 100;
  }
  next();
});

module.exports = mongoose.model('Banner', bannerSchema);
