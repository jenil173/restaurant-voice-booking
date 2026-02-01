const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');

// Create a new booking
router.post('/bookings', bookingController.createBooking);

// Get all bookings
router.get('/bookings', bookingController.getAllBookings);

// Get booking by ID
router.get('/bookings/:id', bookingController.getBookingById);

// Cancel booking
router.delete('/bookings/:id', bookingController.deleteBooking);

// Get weather for a date
router.get('/weather', bookingController.getWeatherForDate);

module.exports = router;
