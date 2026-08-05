const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    role: { type: String, required: true },
    text: { type: String, required: true },
    stars: { type: Number, required: true, default: 5 }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Testimonial', testimonialSchema);