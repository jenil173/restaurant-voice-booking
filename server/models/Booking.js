const mongoose = require("mongoose");

/**
 * Booking Schema
 * Stores restaurant booking information
 */

const bookingSchema = new mongoose.Schema(
  {
    bookingId: {
      type: String,
      unique: true
    },

    customerName: {
      type: String,
      required: true,
      trim: true
    },

    numberOfGuests: {
      type: Number,
      required: true,
      min: 1,
      max: 20
    },

    bookingDate: {
      type: Date,
      required: true
    },

    bookingTime: {
      type: String,
      required: true,
      match: /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/
    },

    cuisinePreference: {
      type: String,
      required: true,
      enum: [
        "Italian",
        "Chinese",
        "Indian",
        "Mexican",
        "Thai"
      ]
    },

    specialRequests: {
      type: String,
      default: ""
    },

    weatherInfo: {
      condition: String,
      temperature: Number,
      description: String,
      humidity: Number,
      windSpeed: Number
    },

    seatingPreference: {
      type: String,
      enum: ["indoor", "outdoor"],
      default: "indoor"
    },

    status: {
      type: String,
      enum: ["confirmed", "cancelled"],
      default: "confirmed"
    }
  },
  {
    timestamps: true
  }
);

/**
 * AUTO GENERATE BOOKING ID (SAFE)
 */
bookingSchema.pre("save", function (next) {
  if (!this.bookingId) {
    this.bookingId =
      "BKG-" +
      Date.now() +
      "-" +
      Math.floor(100000 + Math.random() * 900000);
  }
  next();
});

// Indexes
bookingSchema.index({ bookingDate: 1, bookingTime: 1 });
bookingSchema.index({ customerName: 1 });

module.exports = mongoose.model("Booking", bookingSchema);
