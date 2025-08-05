const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/transportation', {
//   mongodb://localhost:27017/
});
const db = mongoose.connection;
db.on('error', console.error.bind(console, '❌ MongoDB connection error:'));
db.once('open', () => {
  console.log('✅ Connected to MongoDB database: transportation');
});

//  Schema
const bookingSchema = new mongoose.Schema({
    fullName: String,
    phoneNumber: String,
    email: String,
    date: String,
    time: String,
    adults: Number,
    children: Number,
    message: String,
 
});

//  Model
const Booking = mongoose.model('Booking', bookingSchema);

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    trim: true,
  },
  service: {
    type: String,
    required: true,
    enum: [
      'executive-chauffeur',
      'airport-transfers',
      'employee-commute',
      'expat-handling',
      'billing-reports',
      'app-booking',
    ],
  },
  budget: {
    type: String,
    required: true,
    enum: [
      'under-50k',
      '50k-1l',
      '1l-5l',
      '5l-10l',
      'above-10l',
    ],
  },
  message: {
    type: String,
    required: false,
  },
}, { timestamps: true });

const contacting = mongoose.model('contacting', contactSchema);

app.post('/', async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    res.status(201).json({ message: 'Booking saved', booking });
  } catch (err) {
    res.status(500).json({ message: 'Failed to save booking', error: err });
  }
});
app.post('/contact', async (req, res) => {
  try {
    const booking = new contacting(req.body);
    await booking.save();
    res.status(201).json({ message: 'contact saved', booking });
  } catch (err) {
    res.status(500).json({ message: 'Failed to contact booking', error: err });
  }
});

app.get('/bookings', async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch bookings' });
  }
});

app.get('/contactspage', async (req, res) => {
  try {
    const contacts = await contacting.find();
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch contacts' });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
