const Booking = require('../models/Booking');

// Create a booking
const createBooking = async (req, res) => {
  const { roomId, checkInDate, checkOutDate, totalAmount } = req.body;
  try {
    const booking = new Booking({
      userId: req.user._id,
      roomId,
      checkInDate,
      checkOutDate,
      totalAmount,
      status: 'Confirmed' 
    });
    const created = await booking.save();
    res.status(201).json(created);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get all bookings (Admin only)
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({})
      .populate('userId', 'name email')
      .populate('roomId', 'title pricePerDay')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update booking status (Admin only)
const updateBookingStatus = async (req, res) => {
  const { status } = req.body;
  try {
    const booking = await Booking.findById(req.params.id);
    if (booking) {
      booking.status = status || booking.status;
      const updated = await booking.save();
      res.json(updated);
    } else {
      res.status(404).json({ message: 'Booking not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { createBooking, getAllBookings, updateBookingStatus };