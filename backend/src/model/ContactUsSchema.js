const mongoose = require('mongoose');

const contactUsSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },

  subject: { type: String, required: true },
  message: { type: String, required: true },
  attachments: [{ type: String }],

  status: { 
    type: String, 
    enum: ['Pending', 'In Progress', 'Resolved', 'Closed'], 
    default: 'Pending' 
  },
  priority: { 
    type: String, 
    enum: ['Low', 'Medium', 'High'], 
    default: 'Medium' 
  },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date },
  resolvedAt: { type: Date },
  createdBy: { type: String },

  ipAddress: { type: String },
  userAgent: { type: String }
});

module.exports = mongoose.model('ContactUs', contactUsSchema);
