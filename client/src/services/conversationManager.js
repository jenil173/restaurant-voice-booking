// ✅ FINAL PRODUCTION ConversationManager.js
// Voice-safe • Human-language • Weather-smart • Restart-perfect

class ConversationManager {
  constructor() {
    this.reset();
  }

  reset() {
    this.step = "NAME";
    this.weatherFetched = false;

    this.booking = {
      customerName: "",
      numberOfGuests: null,
      bookingDate: null,
      bookingTime: "",
      cuisinePreference: "",
      specialRequests: "",
      seatingPreference: ""
    };
  }

  // ================= GREETING =================
  getGreeting() {
    this.reset();
    return "Hello! Welcome to our restaurant. May I have your name please?";
  }

  // ================= MAIN FLOW =================
  processInput(text) {
    const input = text.toLowerCase().trim();

    switch (this.step) {
      case "NAME": return this.name(input);
      case "GUESTS": return this.guests(input);
      case "DATE": return this.date(input);
      case "TIME": return this.time(input);
      case "CUISINE": return this.cuisine(input);
      case "OCCASION": return this.occasion(input);
      case "SEATING": return this.seating(input);
      case "CONFIRM": return this.confirm(input);
      case "RESTART": return this.restart(input);
      default: return this.getGreeting();
    }
  }

  // ================= NAME =================
  name(input) {
    const name = input
      .replace(/my name is|i am|i'm|this is/gi, "")
      .replace(/[^a-z\s]/gi, "")
      .trim();

    if (!name) return this.reply("Please tell me your name.");

    this.booking.customerName =
      name.charAt(0).toUpperCase() + name.slice(1);

    this.step = "GUESTS";
    return this.reply(
      `Nice to meet you ${this.booking.customerName}. How many guests will be joining you?`
    );
  }

  // ================= GUESTS =================
  guests(input) {
    const map = {
      one: 1, two: 2, three: 3, four: 4, five: 5,
      six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
      eleven: 11, twelve: 12, thirteen: 13, fourteen: 14,
      fifteen: 15, sixteen: 16, seventeen: 17,
      eighteen: 18, nineteen: 19, twenty: 20
    };

    let num = input.match(/\d+/)?.[0];

    if (!num) {
      for (let k in map) {
        if (input.includes(k)) {
          num = map[k];
          break;
        }
      }
    }

    num = parseInt(num);

    if (!num || num < 1 || num > 20) {
      return this.reply("Please tell number of guests between 1 and 20.");
    }

    this.booking.numberOfGuests = num;
    this.step = "DATE";
    return this.reply("When would you like to book your table?");
  }

  // ================= DATE =================
  date(input) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (input.includes("tomorrow")) {
      return this.saveDate(this.addDays(today, 1));
    }

    const after = input.match(/after\s*(\d+)/);
    if (after) {
      return this.saveDate(this.addDays(today, parseInt(after[1])));
    }

    const weekdays = {
      sunday: 0, monday: 1, tuesday: 2,
      wednesday: 3, thursday: 4,
      friday: 5, saturday: 6
    };

    for (let d in weekdays) {
      if (input.includes(d)) {
        let dt = new Date(today);
        while (dt.getDay() !== weekdays[d]) {
          dt.setDate(dt.getDate() + 1);
        }
        if (dt <= today) dt.setDate(dt.getDate() + 7);
        return this.saveDate(dt);
      }
    }

    const months = {
      jan: 0, january: 0,
      feb: 1, february: 1,
      mar: 2, march: 2,
      apr: 3, april: 3,
      may: 4,
      jun: 5, june: 5,
      jul: 6, july: 6,
      aug: 7, august: 7,
      sep: 8, september: 8,
      oct: 9, october: 9,
      nov: 10, november: 10,
      dec: 11, december: 11
    };

    const day = input.match(/\b\d{1,2}\b/);

    for (let m in months) {
      if (input.includes(m) && day) {
        let d = new Date(today.getFullYear(), months[m], parseInt(day[0]));
        if (d <= today) d.setFullYear(d.getFullYear() + 1);
        return this.saveDate(d);
      }
    }

    return this.reply(
      "Please say a valid future date like February 14, next Sunday, or tomorrow."
    );
  }

  addDays(base, days) {
    const d = new Date(base);
    d.setDate(d.getDate() + days);
    return d;
  }

  saveDate(date) {
    this.booking.bookingDate = date;
    this.step = "TIME";
    return this.reply("Perfect. What time would you prefer?");
  }

  // ================= TIME =================
  time(input) {
    const m = input.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/);

    if (!m) return this.reply("Please say time like 7 PM or 10:30 PM.");

    let h = parseInt(m[1]);
    const min = m[2] || "00";

    if (m[3] === "pm" && h < 12) h += 12;
    if (m[3] === "am" && h === 12) h = 0;

    this.booking.bookingTime =
      `${h.toString().padStart(2, "0")}:${min}`;

    this.step = "CUISINE";
    return this.reply(
      "Which cuisine would you like? Indian, Chinese, Italian, Mexican or Thai."
    );
  }

  // ================= CUISINE =================
  cuisine(input) {
    const cuisines = ["indian", "chinese", "italian", "mexican", "thai"];
    const found = cuisines.find(c => input.includes(c));

    if (!found)
      return this.reply("Please choose Indian, Chinese, Italian, Mexican or Thai.");

    this.booking.cuisinePreference =
      found.charAt(0).toUpperCase() + found.slice(1);

    this.step = "OCCASION";
    return this.reply(
      "Is this booking for a special occasion like birthday or anniversary? You can say no."
    );
  }

  // ================= OCCASION =================
  occasion(input) {
    if (input.includes("no")) {
      this.booking.specialRequests = "None";
    } else if (input.includes("yes")) {
      return this.reply("Please tell me the occasion.");
    } else {
      this.booking.specialRequests = input;
    }

    this.step = "SEATING";
    return {
      message: "Let me check the weather for your booking date.",
      needsWeather: true,
      shouldListen: false
    };
  }

  // ================= WEATHER CALLBACK =================
  setWeather(weather) {
    const temp = weather?.temperature;
    const desc = weather?.description;

    return {
      message:
        `The weather on your booking day is expected to be around ${temp} degrees Celsius with ${desc}. ` +
        (weather?.recommendation?.voiceMessage ||
          "Would you prefer indoor or outdoor seating?"),
      shouldListen: true
    };
  }

  // ================= SEATING =================
  seating(input) {
    this.booking.seatingPreference =
      input.includes("out") ? "outdoor" : "indoor";

    this.step = "CONFIRM";
    return this.reply(this.confirmMessage());
  }

  // ================= CONFIRM =================
  confirm(input) {
    if (input.includes("yes")) {
      return {
        confirmed: true,
        shouldListen: false,
        message: "✅ Your booking has been confirmed successfully. Thank you for choosing us."
      };
    }

    if (input.includes("no")) {
      this.step = "RESTART";
      return this.reply("Booking cancelled. Would you like to make a new booking?");
    }

    return this.reply("Please say yes to confirm or no to cancel.");
  }

  // ================= RESTART =================
  restart(input) {
    const restartWords = [
      "yes", "yeah", "new", "again", "restart",
      "rebook", "new booking", "start again",
      "i want", "do new booking"
    ];

    const restart = restartWords.some(w => input.includes(w));

    if (restart) {
      return this.getGreeting();
    }

    return {
      shouldListen: false,
      message: "Thank you for visiting. Have a great day!"
    };
  }

  // ================= HELPERS =================
  confirmMessage() {
    const b = this.booking;
    return `Please confirm your booking:
${b.numberOfGuests} guests
${b.bookingDate.toDateString()}
at ${b.bookingTime}
${b.cuisinePreference} cuisine
${b.seatingPreference} seating

Say yes to confirm or no to cancel.`;
  }

  reply(message) {
    return { message, shouldListen: true };
  }

  getBookingData() {
    return this.booking;
  }
}

export default ConversationManager;
