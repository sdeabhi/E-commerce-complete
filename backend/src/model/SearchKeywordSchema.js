const mongoose = require('mongoose');

const searchKeywordSchema = new mongoose.Schema({
  keyword: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 100,
    trim: true,
  },
  count: {
    type: Number,
    default: 1,  // Initially, when the keyword is first entered, it will have a count of 1
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
  lastSearchedAt: {
    type: Date,
    default: Date.now,
  }
});

// Middleware to update the updatedAt field before saving
searchKeywordSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

// Update the search count if the keyword already exists
searchKeywordSchema.statics.updateSearchCount = async function (keyword) {
  const existingKeyword = await this.findOne({ keyword });
  
  if (existingKeyword) {
    // If the keyword exists, increment the search count and update the lastSearchedAt timestamp
    existingKeyword.count += 1;
    existingKeyword.lastSearchedAt = Date.now();
    await existingKeyword.save();
  } else {
    // If the keyword doesn't exist, create a new entry
    const newKeyword = new this({
      keyword,
      count: 1,
      createdAt: Date.now(),
      lastSearchedAt: Date.now(),
    });
    await newKeyword.save();
  }
};

module.exports = mongoose.model('SearchKeyword', searchKeywordSchema);
