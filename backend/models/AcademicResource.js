const mongoose = require('mongoose');

const academicResourceSchema = new mongoose.Schema({
  title: { type: String, required: true }, 
  subject: { type: String, required: true }, 
  type: { 
    type: String, 
    enum: ['Past Paper', 'Lecture Note', 'Assignment', 'Tutorial'], 
    required: true 
  },
  link: { type: String, required: true }, 
  description: { type: String }, 
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } 
}, { timestamps: true });

module.exports = mongoose.model('AcademicResource', academicResourceSchema);