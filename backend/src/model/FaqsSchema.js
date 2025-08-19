const mongoose = require('mongoose');
const mongoosePaginate = require("mongoose-paginate-v2");
const aggregatePaginate = require("mongoose-aggregate-paginate-v2");
// const idValidator = require("mongoose-id-validator");

const faqSchema = new mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true },

  category: { type: String },
  tags: [{ type: String }],

  isActive: { type: Boolean, default: true },
  displayOrder: { type: Number },

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin', default: null },
  updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin', default: null  }
});

// Add plugins
faqSchema.plugin(mongoosePaginate);
faqSchema.plugin(aggregatePaginate);
// faqSchema.plugin(idValidator);


module.exports = mongoose.model('FAQ', faqSchema);
