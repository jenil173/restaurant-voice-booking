const axios = require("axios");

class WeatherService {
  constructor() {
    this.apiKey = process.env.WEATHER_API_KEY;
    this.baseUrl = "https://api.openweathermap.org/data/2.5";

    this.location = {
      lat: process.env.DEFAULT_LAT || "22.3039",
      lon: process.env.DEFAULT_LON || "70.8022"
    };

    if (!this.apiKey) {
      console.error("❌ WEATHER_API_KEY missing in .env");
    } else {
      console.log("✅ Weather API ready");
    }
  }

  // ==================================================
  // MAIN METHOD
  // ==================================================
  async getWeatherForDate(date) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const booking = new Date(date);
    booking.setHours(0, 0, 0, 0);

    const diffDays = Math.floor(
      (booking - today) / (1000 * 60 * 60 * 24)
    );

    try {
      // TODAY
      if (diffDays === 0) {
        const data = await this.getCurrentWeather();
        return this.attachRecommendation(data);
      }

      // NEXT 5 DAYS
      if (diffDays > 0 && diffDays <= 5) {
        const data = await this.getForecastWeather(diffDays);
        return this.attachRecommendation(data);
      }

      // FUTURE ESTIMATE
      const data = await this.getEstimatedWeather();
      return this.attachRecommendation({
        ...data,
        note: "Estimated weather for future date"
      });

    } catch (err) {
      console.error("⚠ Weather fallback used");

      // ✅ NEVER FAIL VOICE FLOW
      return {
        condition: "clear",
        temperature: 28,
        description: "estimated weather",
        estimated: true,
        recommendation: {
          seatingType: "indoor",
          voiceMessage:
            "Weather forecast is estimated. Indoor seating is recommended for comfort."
        }
      };
    }
  }

  // ==================================================
  // CURRENT
  // ==================================================
  async getCurrentWeather() {
    const url =
      `${this.baseUrl}/weather?lat=${this.location.lat}&lon=${this.location.lon}` +
      `&appid=${this.apiKey}&units=metric`;

    const res = await axios.get(url);
    const d = res.data;

    return {
      condition: d.weather[0].main.toLowerCase(),
      temperature: Math.round(d.main.temp),
      description: d.weather[0].description,
      humidity: d.main.humidity,
      windSpeed: d.wind.speed
    };
  }

  // ==================================================
  // FORECAST (SAFE)
  // ==================================================
  async getForecastWeather(dayOffset) {
    const url =
      `${this.baseUrl}/forecast?lat=${this.location.lat}&lon=${this.location.lon}` +
      `&appid=${this.apiKey}&units=metric`;

    const res = await axios.get(url);

    const target = new Date();
    target.setDate(target.getDate() + dayOffset);

    // find closest forecast (SAFE)
    let closest = res.data.list[0];
    let minDiff = Infinity;

    for (const item of res.data.list) {
      const d = new Date(item.dt * 1000);
      const diff = Math.abs(d - target);
      if (diff < minDiff) {
        minDiff = diff;
        closest = item;
      }
    }

    return {
      condition: closest.weather[0].main.toLowerCase(),
      temperature: Math.round(closest.main.temp),
      description: closest.weather[0].description,
      humidity: closest.main.humidity,
      windSpeed: closest.wind.speed
    };
  }

  // ==================================================
  // ESTIMATED (>5 days)
  // ==================================================
  async getEstimatedWeather() {
    const url =
      `${this.baseUrl}/forecast?lat=${this.location.lat}&lon=${this.location.lon}` +
      `&appid=${this.apiKey}&units=metric`;

    const res = await axios.get(url);
    const last = res.data.list[res.data.list.length - 1];

    return {
      condition: last.weather[0].main.toLowerCase(),
      temperature: Math.round(last.main.temp),
      description: last.weather[0].description,
      humidity: last.main.humidity,
      windSpeed: last.wind.speed
    };
  }

  // ==================================================
  // SEATING INTELLIGENCE
  // ==================================================
  attachRecommendation(weather) {
    const temp = weather.temperature;
    const condition = weather.condition;

    let seatingType = "indoor";
    let voiceMessage = "";

    if (
      temp >= 20 &&
      temp <= 30 &&
      (condition.includes("clear") || condition.includes("cloud"))
    ) {
      seatingType = "outdoor";
      voiceMessage =
        `The weather looks pleasant at around ${temp} degrees Celsius. Outdoor seating would be a nice option.`;
    } else {
      seatingType = "indoor";
      voiceMessage =
        `The weather may not be ideal outdoors. Indoor seating would be more comfortable.`;
    }

    return {
      ...weather,
      recommendation: {
        seatingType,
        voiceMessage
      }
    };
  }
}

module.exports = new WeatherService();
