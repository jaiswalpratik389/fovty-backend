const mongoose = require('mongoose');

const partnerSchema = new mongoose.Schema(
  {
    image: { type: String, required: true }, 
    description: { type: String, default: "" } 
  },
  { timestamps: true }
);

module.exports = mongoose.model('Partner', partnerSchema);