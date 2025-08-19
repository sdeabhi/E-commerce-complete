const mongoose = require('mongoose');

const newsletterSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  name: { type: String },
  subscriptionDate: { type: Date, default: Date.now },
  isSubscribed: { type: Boolean, default: true },

  subject: { type: String, required: true },
  content: { type: String, required: true },
  sentDate: { type: Date },
  sentBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },

  openCount: { type: Number, default: 0 },
  clickCount: { type: Number, default: 0 },
  lastOpenedAt: { type: Date },
  lastClickedAt: { type: Date },

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date }
});

module.exports = mongoose.model('Newsletter', newsletterSchema);
