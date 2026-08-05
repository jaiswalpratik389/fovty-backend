const express = require('express');
const { getPartners, createPartner,updatePartner, deletePartner } = require('../controllers/partnerController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getPartners);
router.post('/', protect, adminOnly, createPartner);
router.delete('/:id', protect, adminOnly, deletePartner);
router.put('/:id', protect, adminOnly, updatePartner);

module.exports = router;