const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { 
    type: String, 
    enum: ['Lecture Hall', 'Lab', 'Meeting Room'], 
    required: true 
  },
  capacity: { type: Number, required: true },
  features: [String], 
  isAvailable: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Resource', resourceSchema);