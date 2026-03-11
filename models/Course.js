const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  courseName: { type: String, required: true },
  courseCode: { type: String, required: true, unique: true },
  instructor: { type: String, required: true },
  credits: { type: Number, default: 3 },
  capacity: { type: Number, default: 30 }
});

module.exports = mongoose.model('Course', courseSchema);