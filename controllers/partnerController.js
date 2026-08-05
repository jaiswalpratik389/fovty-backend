const Partner = require('../models/Partner');

// Get all partners
const getPartners = async (req, res) => {
  try {
    const partners = await Partner.find({}).sort({ createdAt: -1 });
    res.json(partners);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updatePartner = async (req, res) => {
  const { image, description } = req.body;
  try {
    const partner = await Partner.findById(req.params.id);

    if (partner) {
      partner.image = image || partner.image;
      partner.description = description !== undefined ? description : partner.description;

      const updatedPartner = await partner.save();
      res.json(updatedPartner);
    } else {
      res.status(404).json({ message: 'Partner not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
// Create a partner (Admin only)
const createPartner = async (req, res) => {
  const { image, description } = req.body;
  try {
    const partner = new Partner({ image, description });
    const created = await partner.save();
    res.status(201).json(created);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete a partner (Admin only)
const deletePartner = async (req, res) => {
  try {
    const partner = await Partner.findById(req.params.id);
    if (partner) {
      await Partner.deleteOne({ _id: req.params.id });
      res.json({ message: 'Partner logo removed successfully' });
    } else {
      res.status(404).json({ message: 'Partner not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getPartners, createPartner,updatePartner, deletePartner };