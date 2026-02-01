# 📖 Setup Guide - Restaurant Voice Booking Agent

This guide provides detailed step-by-step instructions to set up and run the Restaurant Voice Booking Agent.

## 🎯 Quick Start (For the Impatient)

```bash
# 1. Clone and navigate
git clone <your-repo-url>
cd restaurant-voice-booking

# 2. Backend setup
cd server
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and OpenWeatherMap API key
npm run dev

# 3. Frontend setup (new terminal)
cd ../client
npm install
npm start

# 4. Open browser at http://localhost:3000
```

## 📋 Detailed Setup Instructions

### Step 1: Prerequisites Installation

#### Install Node.js and npm
1. Download from [nodejs.org](https://nodejs.org/)
2. Choose LTS version (v14 or higher)
3. Verify installation:
   ```bash
   node --version  # Should show v14.x or higher
   npm --version   # Should show 6.x or higher
   ```

#### Install MongoDB

**Option A: Local Installation**

**For Windows:**
1. Download from [mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)
2. Run installer, choose "Complete" installation
3. Install as Windows Service
4. Start MongoDB:
   ```bash
   net start MongoDB
   ```

**For macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**For Linux:**
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

**Option B: MongoDB Atlas (Cloud - Recommended for beginners)**
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for free account
3. Create a free cluster (M0)
4. Wait for cluster to be created (~5 minutes)
5. Click "Connect" → "Connect your application"
6. Copy the connection string
7. Replace `<password>` with your database user password
8. Use this connection string as `MONGODB_URI` in `.env`

### Step 2: Get OpenWeatherMap API Key

1. Go to [openweathermap.org](https://openweathermap.org/)
2. Click "Sign Up" in top right
3. Create free account
4. After login, go to "API keys" tab
5. You'll see a default API key OR click "Generate" for new one
6. Copy the API key
7. **Wait 10-15 minutes** for API key activation
8. Test your key:
   ```bash
   curl "https://api.openweathermap.org/data/2.5/weather?q=London&appid=YOUR_API_KEY"
   ```
9. If you get weather data (not error 401), your key is active

### Step 3: Project Setup

#### Clone the Repository

```bash
git clone <your-repository-url>
cd restaurant-voice-booking
```

Or if you have the zip file:
```bash
unzip restaurant-voice-booking.zip
cd restaurant-voice-booking
```

#### Verify Project Structure

```bash
ls -la
# You should see:
# - server/
# - client/
# - README.md
# - .gitignore
```

### Step 4: Backend Configuration

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# This will install:
# - express
# - mongoose
# - dotenv
# - cors
# - axios
# - joi
# - morgan
```

#### Configure Environment Variables

```bash
# Copy example file
cp .env.example .env

# Open .env in text editor
nano .env  # or use your preferred editor
```

Edit the `.env` file:

```env
# Server Configuration
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000

# MongoDB Configuration
# For local MongoDB:
MONGODB_URI=mongodb://localhost:27017/restaurant-booking

# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/restaurant-booking?retryWrites=true&w=majority

# Weather API Configuration
WEATHER_API_KEY=paste_your_actual_api_key_here

# Default Restaurant Location (Rajkot, Gujarat)
DEFAULT_LAT=22.3039
DEFAULT_LON=70.8022
```

**Important Notes:**
- Replace `paste_your_actual_api_key_here` with your OpenWeatherMap API key
- If using MongoDB Atlas, replace the entire `MONGODB_URI` line with your connection string
- Do NOT commit the `.env` file to Git (it's in `.gitignore`)

#### Test Backend

```bash
# Start the backend server
npm run dev

# You should see:
# ✅ MongoDB connected successfully
# 📊 Database: restaurant-booking
# 🚀 Server running on port 5000
```

If you see errors:
- MongoDB connection error → Check MongoDB is running or Atlas connection string is correct
- Port in use → Change PORT in `.env` to 5001 or another available port

Test the API:
```bash
# In a new terminal
curl http://localhost:5000/health

# Should return:
# {"status":"OK","message":"Restaurant Booking API is running","timestamp":"..."}
```

### Step 5: Frontend Configuration

Open a **new terminal** (keep backend running):

```bash
# Navigate to client directory
cd client  # (from project root)

# Install dependencies
npm install

# This will install:
# - react
# - react-dom
# - react-scripts
# - axios
```

#### Configure Environment Variables

```bash
# Copy example file
cp .env.example .env

# Edit .env
nano .env  # or use your preferred editor
```

Edit the `.env` file:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

If you changed the backend PORT to 5001:
```env
REACT_APP_API_URL=http://localhost:5001/api
```

### Step 6: Running the Application

#### Start Backend (if not already running)

```bash
# Terminal 1
cd server
npm run dev
```

#### Start Frontend

```bash
# Terminal 2
cd client
npm start
```

The React app will automatically open in your browser at `http://localhost:3000`

If it doesn't open automatically:
- Open your browser
- Go to `http://localhost:3000`

### Step 7: First Use

1. **Allow Microphone Access**
   - Browser will ask for microphone permission
   - Click "Allow"
   - If you accidentally clicked "Deny", go to browser settings and enable microphone for localhost

2. **Browser Compatibility**
   - ✅ Chrome (recommended)
   - ✅ Microsoft Edge
   - ✅ Safari
   - ❌ Firefox (limited Web Speech API support)

3. **Test Voice Features**
   - Click "Start Booking" button
   - Agent will greet you
   - Speak clearly when prompted
   - Wait for agent to finish speaking before responding

### Step 8: Making Your First Booking

1. Click **"Start Booking"**
2. Agent: "Hello! Welcome to our restaurant booking service..."
3. **You say**: "Yes, I'd like to book a table"
4. Agent: "Great! May I have your name please?"
5. **You say**: "My name is John"
6. Agent: "Thank you, John! How many guests?"
7. **You say**: "Four"
8. Agent: "Perfect! What date would you like?"
9. **You say**: "Tomorrow"
10. Agent: "What time would you prefer?"
11. **You say**: "7 PM"
12. Agent: "What type of cuisine?"
13. **You say**: "Italian"
14. Agent: "Any special requests?"
15. **You say**: "None"
16. Agent fetches real weather and suggests seating
17. **You say**: "Yes" (to confirm seating)
18. Agent confirms all details
19. **You say**: "Yes" (final confirmation)
20. Booking is saved and confirmation is displayed!

## 🔍 Verification Steps

### Verify Backend is Working

```bash
# Test health endpoint
curl http://localhost:5000/health

# Test weather endpoint
curl "http://localhost:5000/api/weather?date=2026-02-01"

# Test get bookings
curl http://localhost:5000/api/bookings
```

### Verify Database Connection

**For Local MongoDB:**
```bash
# Open MongoDB shell
mongo

# Switch to database
use restaurant-booking

# Check collections
show collections

# View bookings (after making one)
db.bookings.find().pretty()

# Exit
exit
```

**For MongoDB Atlas:**
1. Go to your cluster in Atlas
2. Click "Collections"
3. You should see `restaurant-booking` database
4. Click it to see `bookings` collection

### Verify Weather API

Test your API key directly:
```bash
curl "https://api.openweathermap.org/data/2.5/weather?q=London&appid=YOUR_API_KEY&units=metric"
```

Should return JSON with weather data.

## 🐛 Common Issues and Solutions

### Issue 1: "npm command not found"
**Solution:** Node.js is not installed or not in PATH
```bash
# Reinstall Node.js from nodejs.org
# Make sure to check "Add to PATH" during installation
```

### Issue 2: "MongoDB connection failed"
**Solution A (Local MongoDB):**
```bash
# Check if MongoDB is running
# Windows:
net start MongoDB
# macOS:
brew services start mongodb-community
# Linux:
sudo systemctl start mongodb
```

**Solution B (Atlas):**
- Verify connection string is correct
- Check database user exists
- Ensure IP is whitelisted (add 0.0.0.0/0 to allow all)

### Issue 3: "Port 5000 already in use"
**Solution:**
```bash
# Find process using port 5000
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -i :5000
kill -9 <PID>

# OR change port in server/.env
PORT=5001
```

### Issue 4: "Microphone not working"
**Solution:**
- Use Chrome or Edge browser
- Go to browser settings → Privacy → Microphone
- Ensure localhost has microphone access
- Use HTTPS in production (required for Web Speech API)

### Issue 5: "Weather API returns 401 Unauthorized"
**Solution:**
- API key is not active yet (wait 10-15 minutes after creation)
- API key is incorrect (copy again from OpenWeatherMap)
- Exceeded free tier limits (60 calls/minute)

### Issue 6: "React app can't connect to backend"
**Solution:**
```bash
# Check backend is running
curl http://localhost:5000/health

# Verify REACT_APP_API_URL in client/.env
# Restart React app after changing .env
cd client
npm start
```

### Issue 7: "Voice recognition not working"
**Solution:**
- Speak clearly and loudly
- Reduce background noise
- Check microphone is working (test in system settings)
- Try refreshing the page
- Clear browser cache

## 📱 Mobile Testing

Web Speech API has limited mobile support:
- ✅ Chrome on Android
- ⚠️ Safari on iOS (limited)
- ❌ Firefox mobile

For best experience, use desktop Chrome or Edge.

## 🚀 Next Steps

After successful setup:

1. **Read the README.md** for full documentation
2. **Test all conversation flows** to understand the system
3. **Review the code** to understand implementation
4. **Make modifications** if needed for your use case
5. **Deploy to production** (see Deployment section in README.md)

## 📞 Getting Help

If you encounter issues not covered here:

1. Check browser console for errors (F12)
2. Check backend terminal for error logs
3. Verify all environment variables are set correctly
4. Ensure all prerequisites are installed
5. Try the troubleshooting steps above

## ✅ Checklist

Before submitting, ensure:

- [ ] MongoDB is running and connected
- [ ] Backend starts without errors
- [ ] Frontend loads in browser
- [ ] Microphone permission granted
- [ ] Voice recognition works
- [ ] Weather API returns data
- [ ] Bookings save to database
- [ ] All conversation states work
- [ ] Confirmation screen displays
- [ ] API endpoints respond correctly

---

**Congratulations!** 🎉 You now have a fully functional voice-enabled restaurant booking system running locally!