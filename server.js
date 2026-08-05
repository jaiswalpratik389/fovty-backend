const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db.js');
const authRoutes = require('./routes/authRoutes.js');
const roomRoutes = require('./routes/roomRoutes.js');
const testimonialRoutes = require('./routes/testimonialRoutes.js');
const partnerRoutes = require('./routes/partnerRoutes.js');
const bookingRoutes = require('./routes/bookingRoutes.js');

dotenv.config();

connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json()); 
app.use(express.json({ limit: '10mb' })); 
app.use(express.urlencoded({ limit: '100mb', extended: true }));

// Routes
app.use('/api/user', authRoutes);
app.use('/api/rooms', roomRoutes);
app.use('/api/testimonials', testimonialRoutes);
app.use('/api/partners', partnerRoutes);
app.use('/api/bookings', bookingRoutes);

// Test API Route
app.get('/', (req, res) => {
  res.send('Fovty Solutions API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});