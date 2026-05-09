const mongoose = require('mongoose');

const expertSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  experience: { type: Number, required: true },
  rating: { type: Number, required: true },
  bio: { type: String },
  profileImage: { type: String },
  availableSlots: [{
    date: { type: String, required: true },
    times: [{ type: String, required: true }]
  }]
}, { timestamps: true });

module.exports = mongoose.model('Expert', expertSchema);
