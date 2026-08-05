// const mongoose = require('mongoose');

// const roomSchema = new mongoose.Schema(
//   {
//     title: { type: String, required: true },
//     description: { type: String, required: true },
//     pricePerDay: { type: Number, required: true },
//     location: { type: String, required: true },
//     image: { type: String, required: true }, // Image URL (लोकल या ऑनलाइन इमेज लिंक)
//     spaceType: { 
//       type: String, 
//       enum: ['Meeting Room', 'Co-working Desk', 'Luxury Suite'], 
//       required: true 
//     },
//     isAvailable: { type: Boolean, default: true }
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model('Room', roomSchema);

// backend/models/Room.js खोलें और पूरा कोड इससे बदलें:
const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    pricePerDay: { type: Number, required: true },
    location: { type: String, required: true },
    images: { type: [String], required: true }, 
    spaceType: { 
      type: String, 
      required: true 
    },
    isAvailable: { type: Boolean, default: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Room', roomSchema);