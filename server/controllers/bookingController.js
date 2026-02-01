const Booking = require('../models/Booking');
const weatherService = require('../services/weatherService');
const Joi = require('joi');

/**
 * Booking validation
 * Accepts future date string or Date
 */
const bookingValidationSchema = Joi.object({
  customerName: Joi.string().min(2).max(100).required(),

  numberOfGuests: Joi.number().integer().min(1).max(20).required(),

  bookingDate: Joi.required(), // 🔥 allow string OR date

  bookingTime: Joi.string()
    .pattern(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .required(),

  cuisinePreference: Joi.string()
    .valid(
      'Italian',
      'Chinese',
      'Indian',
      'Mexican',
      'Japanese',
      'Thai',
      'Continental',
      'Other'
    )
    .required(),

  specialRequests: Joi.string().allow('').max(500),

  seatingPreference: Joi.string()
    .valid('indoor', 'outdoor', 'no preference')
    .default('no preference')
});

class BookingController {

  // ======================
  // CREATE BOOKING
  // ======================
  async createBooking(req, res) {
    try {
      const { error, value } = bookingValidationSchema.validate(req.body);

      if (error) {
        return res.status(400).json({
          success: false,
          message: 'Validation error',
          errors: error.details.map(d => d.message)
        });
      }

      // ✅ Convert bookingDate safely
      const bookingDate = new Date(value.bookingDate);

      if (isNaN(bookingDate.getTime())) {
        return res.status(400).json({
          success: false,
          message: 'Invalid booking date'
        });
      }

      let weatherInfo = null;
      let seatingPreference = value.seatingPreference;

      // 🌤 WEATHER FETCH
      try {
        const weatherData =
          await weatherService.getWeatherForDate(bookingDate);

        weatherInfo = weatherData;

        if (
          seatingPreference === 'no preference' &&
          weatherData?.recommendation?.seatingType
        ) {
          seatingPreference = weatherData.recommendation.seatingType;
        }

      } catch (err) {
        console.error('Weather failed:', err.message);

        weatherInfo = {
          condition: 'unknown',
          description: 'Weather unavailable'
        };
      }

      const booking = new Booking({
        ...value,
        bookingDate,
        weatherInfo,
        seatingPreference,
        status: 'confirmed'
      });

      await booking.save();

      return res.status(201).json({
        success: true,
        message: 'Booking created successfully',
        data: booking
      });

    } catch (err) {
      console.error(err);
      return res.status(500).json({
        success: false,
        message: 'Failed to create booking',
        error: err.message
      });
    }
  }

  // ======================
  // GET ALL BOOKINGS
  // ======================
  async getAllBookings(req, res) {
    try {
      const bookings = await Booking.find().sort({ createdAt: -1 });

      return res.status(200).json({
        success: true,
        data: bookings
      });
    } catch {
      return res.status(500).json({
        success: false,
        message: 'Failed to fetch bookings'
      });
    }
  }

  // ======================
  // GET BY ID
  // ======================
  async getBookingById(req, res) {
    try {
      const booking = await Booking.findById(req.params.id);

      if (!booking) {
        return res.status(404).json({
          success: false,
          message: 'Booking not found'
        });
      }

      return res.status(200).json({
        success: true,
        data: booking
      });
    } catch {
      return res.status(400).json({
        success: false,
        message: 'Invalid booking ID'
      });
    }
  }

  // ======================
  // CANCEL BOOKING
  // ======================
  async deleteBooking(req, res) {
    try {
      const booking = await Booking.findById(req.params.id);

      if (!booking) {
        return res.status(404).json({
          success: false,
          message: 'Booking not found'
        });
      }

      booking.status = 'cancelled';
      await booking.save();

      return res.status(200).json({
        success: true,
        message: 'Booking cancelled successfully',
        data: booking
      });
    } catch {
      return res.status(400).json({
        success: false,
        message: 'Invalid booking ID'
      });
    }
  }

  // ======================
  // WEATHER ENDPOINT
  // ======================
  async getWeatherForDate(req, res) {
    try {
      const { date } = req.query;

      if (!date) {
        return res.status(400).json({
          success: false,
          message: 'Date parameter required'
        });
      }

      const parsedDate = new Date(date);

      if (isNaN(parsedDate.getTime())) {
        return res.status(400).json({
          success: false,
          message: 'Invalid date format'
        });
      }

      const weather =
        await weatherService.getWeatherForDate(parsedDate);

      return res.status(200).json({
        success: true,
        data: weather
      });

    } catch (err) {
      return res.status(500).json({
        success: false,
        message: 'Weather fetch failed',
        error: err.message
      });
    }
  }
}

module.exports = new BookingController();
