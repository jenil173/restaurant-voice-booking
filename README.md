🍽️ Restaurant Voice Booking Assistant

A voice-enabled restaurant booking system that allows users to book tables using natural speech, receive weather-based seating suggestions, and store booking data securely in MongoDB Atlas.

This project simulates a real restaurant voice receptionist using modern web technologies.

📌 Project Overview

The Restaurant Voice Booking Assistant provides a smooth, human-like conversation flow where users can:

Speak naturally

Book a table step by step

Get weather suggestions

Confirm or cancel bookings

Restart the conversation anytime

The system intelligently understands flexible user input such as:

“two people”

“next Sunday”

“after five days”

“yes confirm”

“no cancel booking”

✨ Features
🎙 Voice Interaction

Speech-to-Text using Web Speech API

Text-to-Speech responses

Hands-free booking experience

🧠 Smart Conversation Engine

Step-by-step guided flow

No conversation loops

Handles unclear voice input

Supports cancel & restart

📅 Intelligent Date Recognition

Supports:

February 14

14 February

Feb 15

tomorrow

next Sunday

after 5 days

Automatically converts speech into valid future dates.

🌦 Weather Integration

Real weather API integration

Future date weather estimation

Displays temperature in Celsius

Weather-based seating advice

Example:

The weather on your booking day is expected to be around 31°C with clear sky.

🪑 Seating Recommendation

Indoor / outdoor suggestions

Based on temperature and weather

User choice always respected

💾 Booking Storage

MongoDB Atlas database

Saves complete booking details

Booking status management

🔁 Error Handling

Handles invalid speech

Prevents app crashes

Safe fallback messages

Smooth restart support

🛠 Tech Stack
Frontend

React.js

Web Speech API

CSS

Backend

Node.js

Express.js

MongoDB Atlas

Mongoose

External API

OpenWeatherMap API

📂 Folder Structure
restaurant-voice-booking/
│
├── client/
│   └── src/
│       ├── components/
│       │   └── VoiceAgent.jsx
│       ├── services/
│       │   ├── conversationManager.js
│       │   ├── voiceService.js
│       │   └── apiService.js
│       └── App.js
│
├── server/
│   ├── controllers/
│   │   └── bookingController.js
│   ├── models/
│   │   └── Booking.js
│   ├── routes/
│   │   └── bookingRoutes.js
│   ├── services/
│   │   └── weatherService.js
│   ├── config/
│   │   └── database.js
│   └── server.js
│
└── README.md

⚙ Environment Setup

Create a .env file inside the server folder.

PORT=5000
MONGODB_URI=your_mongodb_connection_string
WEATHER_API_KEY=your_openweather_api_key
DEFAULT_LAT=22.3039
DEFAULT_LON=70.8022
NODE_ENV=development


⚠ Important
Never upload .env file to GitHub.

Add this to .gitignore:

.env

▶ How to Run the Project
Backend
cd server
npm install
npm run dev


API runs at:
http://localhost:5000/api

Frontend
cd client
npm install
npm start


Application runs at:
http://localhost:3000

🎤 Sample Conversation
Agent: Hello! Welcome to our restaurant. May I have your name please?
User: Ajay
Agent: How many guests will be joining you?
User: two people
Agent: When would you like to book your table?
User: next Sunday
Agent: What time would you prefer?
User: 7 PM
Agent: Which cuisine would you like?
User: Italian
Agent: Is this booking for a special occasion?
User: birthday
Agent: The weather is expected to be around 31°C.
Agent: Indoor seating would be more comfortable.
Agent: Please confirm your booking.
User: yes
Agent: Your booking has been confirmed successfully.

🌐 Browser Support

Google Chrome ✅

Microsoft Edge ✅

(Voice recognition works best in Chromium browsers.)

🎯 Use Cases

Restaurant table booking system

Smart reception assistant

Voice-based kiosk

AI customer support prototype

📘 What You Learn From This Project

Voice UI development

Conversational system design

Real-time API integration

Full-stack project architecture

MongoDB Atlas integration

Error-resilient application flow

👨‍💻 Author

Jenil Gajipara
Frontend & MERN Stack Developer

🚀 Future Enhancements

Admin dashboard

SMS / Email confirmation

Multi-language support

AI NLP integration

Table availability system

Authentication module

📄 License
This project is created for educational and learning purposes.