const express = require('express');
const { getTestimonials,updateTestimonial, createTestimonial, deleteTestimonial } = require('../controllers/testimonialController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getTestimonials);
router.post('/', protect, adminOnly, createTestimonial);
router.delete('/:id', protect, adminOnly, deleteTestimonial);
router.put('/:id', protect, adminOnly, updateTestimonial);

module.exports = router;