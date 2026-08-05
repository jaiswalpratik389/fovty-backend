
const Room = require('../models/Room');

// Get all rooms
const getRooms = async (req, res) => {
  try {
    const rooms = await Room.find({});
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a new room
const createRoom = async (req, res) => {
  const { title, description, pricePerDay, location, images, spaceType } = req.body; 

  try {
    const room = new Room({
      title,
      description,
      pricePerDay,
      location,
      images, 
      spaceType
    });

    const createdRoom = await room.save();
    res.status(201).json(createdRoom);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update a room
const updateRoom = async (req, res) => {
  const { title, description, pricePerDay, location, images, spaceType, isAvailable } = req.body;

  try {
    const room = await Room.findById(req.params.id);

    if (room) {
      room.title = title || room.title;
      room.description = description || room.description;
      room.pricePerDay = pricePerDay || room.pricePerDay;
      room.location = location || room.location;
      room.images = images || room.images;
      room.spaceType = spaceType || room.spaceType;
      room.isAvailable = isAvailable !== undefined ? isAvailable : room.isAvailable;

      const updatedRoom = await room.save();
      res.json(updatedRoom);
    } else {
      res.status(404).json({ message: 'Room not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete a room
const deleteRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (room) {
      await Room.deleteOne({ _id: req.params.id });
      res.json({ message: 'Room removed successfully' });
    } else {
      res.status(404).json({ message: 'Room not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getRooms, createRoom, updateRoom, deleteRoom };