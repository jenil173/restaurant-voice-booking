import axios from "axios";

const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5000/api";

class ApiService {
  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        "Content-Type": "application/json"
      },
      timeout: 15000
    });

    // ======================
    // REQUEST LOG
    // ======================
    this.client.interceptors.request.use(
      (config) => {
        console.log(
          "➡️ API:",
          config.method?.toUpperCase(),
          config.url
        );
        return config;
      },
      (error) => Promise.reject(error)
    );

    // ======================
    // RESPONSE LOG
    // ======================
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        console.error(
          "❌ API ERROR:",
          error.response?.data || error.message
        );

        // ❗ VERY IMPORTANT
        // Let catch() handle the error
        return Promise.reject(error);
      }
    );
  }

  // ======================
  // CREATE BOOKING
  // ======================
  async createBooking(data) {
    const res = await this.client.post("/bookings", data);

    return res.data; // { success, data }
  }

  // ======================
  // GET ALL BOOKINGS
  // ======================
  async getAllBookings(filters = {}) {
    const res = await this.client.get("/bookings", {
      params: filters
    });

    return res.data;
  }

  // ======================
  // GET BOOKING BY ID
  // ======================
  async getBookingById(id) {
    const res = await this.client.get(`/bookings/${id}`);
    return res.data;
  }

  // ======================
  // CANCEL BOOKING
  // ======================
  async cancelBooking(id) {
    const res = await this.client.delete(`/bookings/${id}`);
    return res.data;
  }

  // ======================
  // WEATHER
  // ======================
  async getWeatherForDate(date) {
    const res = await this.client.get("/weather", {
      params: { date }
    });

    return res.data;
  }
}

export default new ApiService();
