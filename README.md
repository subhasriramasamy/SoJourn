# 🌍 Travel Expense AI

An intelligent travel planning application that uses AI to estimate trip costs, plan routes, and discover points of interest.

## ✨ Features

### 🔐 Authentication
- User signup and login with JWT tokens
- Secure password hashing with bcrypt
- Session management

### 🗺️ Route Planning
- Interactive map with OpenStreetMap tiles
- Add multiple stops between start and end locations
- Real-time geocoding with Nominatim
- Route calculation with OSRM (Open Source Routing Machine)
- Visual route display with blue tracking lines
- Distance and duration estimates

### 🤖 AI-Powered Cost Estimation
- Integration with Llama-compatible APIs (Groq, Together AI, OpenRouter, etc.)
- Intelligent cost breakdown:
  - 🚗 Transport costs (car, train, bus, flight)
  - 🍽️ Food expenses
  - 🏨 Hotel accommodation
  - 🎫 Other expenses
- Personalized estimates based on:
  - Number of travelers
  - Trip duration
  - Transport mode
  - Route distance
- **Detailed cost explanations** with AI-generated insights
- **Budget-friendly pricing** based on Indian market rates:
  - Transport: ₹2-3/km for cars, ₹0.20-0.35/km for buses, ₹800-1500 for flights
  - Food: ₹100-250 per person per day (street food to basic restaurants)
  - Hotels: ₹300-800 per room per night (budget to decent hotels)
  - Miscellaneous: Entry fees (₹20-100), local transport, shopping, snacks

### 📍 Points of Interest (POI)
- Discover nearby places using Overpass API:
  - 🍽️ Restaurants (includes cafes & fast food)
  - 🏨 Hotels (includes motels, guest houses & hostels)
  - 🏞️ Viewpoints (includes attractions, peaks & beaches)
  - 🛕 Places of worship
  - ⛽ Petrol Bunks (includes fuel stations & EV charging stations)
- **High-quality images** for each POI:
  - Wikimedia Commons integration for places with photos
  - Curated Unsplash images by category (6+ variations)
  - Automatic fallback for failed image loads
  - Visual variety across different POIs
- Bookmark favorite locations
- Filter by category
- Detailed POI information with contact details, hours, and addresses

### 🔗 Booking Integration
- Direct links to MakeMyTrip for:
  - Hotel bookings
  - Flight reservations

### 💾 Trip History
- Save planned trips to database
- View past trip details
- Access cost breakdowns
- Review route information

## 🛠️ Tech Stack

### Backend
- **Node.js** + **Express** - REST API server
- **SQLite** (better-sqlite3) - Lightweight database
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Axios** - HTTP client for external APIs
- **Joi** - Request validation

### Frontend
- **React** - UI framework
- **Vite** - Build tool
- **React Router** - Client-side routing
- **Leaflet** - Interactive maps
- **Axios** - API requests

### External APIs
- **Nominatim** - Geocoding (address → coordinates)
- **OSRM** - Route calculation
- **Overpass API** - Points of interest
- **Llama API** - AI cost estimation (Groq/Together/OpenRouter compatible)

## 📦 Installation

### Prerequisites
- Node.js 16+ and npm
- A Llama-compatible API key (Groq recommended - free tier available)

### 1. Clone/Navigate to Project
```bash
cd C:\Users\abina\CascadeProjects\travel-expense-ai
```

### 2. Backend Setup
```bash
cd server
npm install
```

Create `.env` file (already created, just update values):
```env
PORT=5000
JWT_SECRET=8f3a9c2e7b1d4f6a9e2c5b8d1f4a7c0e3b6d9f2a5c8e1b4d7f0a3c6e9b2d5f8a1
LLAMA_API_BASE=https://api.groq.com/openai/v1
LLAMA_API_KEY=your_groq_api_key_here
LLAMA_MODEL=llama-3.1-8b-instant
```

**Get a free Groq API key:**
1. Visit https://console.groq.com/
2. Sign up (free)
3. Go to API Keys → Create new key
4. Copy and paste into `.env`

Start server:
```bash
npm run dev
```
Server runs on http://localhost:5000

### 3. Frontend Setup
Open a new terminal:
```bash
cd C:\Users\abina\CascadeProjects\travel-expense-ai\client
npm install
npm run dev
```
Client runs on http://localhost:5173

## 🚀 Usage

### 1. Sign Up / Login
- Create an account with email and password (min 6 characters)
- Login to access all features

### 2. Plan Your Route (Home Page)
1. Enter **start location** (e.g., "Mumbai, India")
2. Optionally add **stops** along the way
3. Enter **end location** (e.g., "Goa, India")
4. Click **"Show Route on Map"**
5. View route with blue tracking line and distance/duration
6. Click **"Next: Plan Details"** to go to Dashboard

### 3. Get AI Estimate (Dashboard)
1. Select **transport mode** (car/train/bus/flight)
2. Enter **number of people**
3. Enter **number of days**
4. Click **"Get AI Cost Estimate"**
5. View detailed cost breakdown:
   - Total estimated cost
   - Transport, food, hotel, and other expenses
   - AI-generated notes and suggestions

### 4. Explore POIs
- Browse nearby restaurants, hotels, viewpoints, worship places, toilets
- Click category buttons to filter
- Bookmark interesting places
- Click website links for more info

### 5. Book Hotels & Flights
- Click **"Search Hotels on MakeMyTrip"** - opens MakeMyTrip with your destination
- Click **"Search Flights on MakeMyTrip"** - opens flight search

### 6. Save Trip
- Click **"Save Trip to History"** after getting estimate
- Access saved trips in **Profile** page

### 7. View History (Profile Page)
- See all your saved trips
- Click **"View Details"** to see:
  - Route information
  - Trip parameters
  - Full cost breakdown

## 🎨 UI Features

- **Modern gradient design** with dark theme
- **Responsive layout** - works on desktop and mobile
- **Smooth animations** and hover effects
- **Loading states** for better UX
- **Success/error alerts** for user feedback
- **Stat cards** for quick data visualization
- **Interactive map** with markers and route lines

## 🔧 Configuration

### Alternative Llama Providers

**Together AI:**
```env
LLAMA_API_BASE=https://api.together.xyz/v1
LLAMA_API_KEY=your_together_key
LLAMA_MODEL=meta-llama/Meta-Llama-3.1-8B-Instruct-Turbo
```

**OpenRouter:**
```env
LLAMA_API_BASE=https://openrouter.ai/api/v1
LLAMA_API_KEY=your_openrouter_key
LLAMA_MODEL=meta-llama/llama-3.1-8b-instruct
```

**Local Llama Server (Ollama/LM Studio):**
```env
LLAMA_API_BASE=http://localhost:11434/v1
LLAMA_API_KEY=dummy
LLAMA_MODEL=llama3.1
```

## 📁 Project Structure

```
travel-expense-ai/
├── server/
│   ├── data/              # SQLite database (auto-created)
│   ├── lib/
│   │   └── db.js          # Database initialization
│   ├── middleware/
│   │   └── auth.js        # JWT authentication
│   ├── routes/
│   │   ├── auth.js        # Signup/login
│   │   ├── trips.js       # Trip CRUD
│   │   ├── pois.js        # POI fetching
│   │   └── ai.js          # AI estimation
│   ├── index.js           # Express server
│   ├── package.json
│   └── .env               # Environment variables
│
└── client/
    ├── src/
    │   ├── components/
    │   │   └── MapView.jsx    # Leaflet map component
    │   ├── pages/
    │   │   ├── Login.jsx      # Login page
    │   │   ├── Signup.jsx     # Signup page
    │   │   ├── Home.jsx       # Route planning
    │   │   ├── Dashboard.jsx  # Trip dashboard
    │   │   └── Profile.jsx    # Trip history
    │   ├── App.jsx            # Main app + routing
    │   ├── api.js             # API client
    │   ├── main.jsx           # React entry
    │   └── styles.css         # Global styles
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## 🗄️ Database Schema

### users
- `id` - UUID primary key
- `email` - Unique email
- `password_hash` - Bcrypt hash
- `created_at` - Timestamp

### trips
- `id` - UUID primary key
- `user_id` - Foreign key to users
- `title` - Trip name
- `start_location` - Start point
- `end_location` - Destination
- `stops_json` - JSON array of stops
- `params_json` - Trip parameters (transport, people, days)
- `estimate_json` - AI cost estimate
- `created_at` - Timestamp

### bookmarks
- `id` - UUID primary key
- `user_id` - Foreign key to users
- `trip_id` - Foreign key to trips (optional)
- `name` - POI name
- `type` - POI category
- `url` - Website link
- `lat`, `lon` - Coordinates
- `created_at` - Timestamp

## 🌐 API Endpoints

### Authentication
- `POST /auth/signup` - Create account
- `POST /auth/login` - Login

### Trips (requires auth)
- `GET /trips` - List user's trips
- `GET /trips/:id` - Get trip details
- `POST /trips/save` - Save new trip
- `GET /trips/history/all` - Get trip history

### POIs (requires auth)
- `GET /pois?lat=&lon=&radius=&categories=` - Fetch nearby POIs

### AI (requires auth)
- `POST /ai/estimate` - Get cost estimate
  - Body: `{ route: {...}, params: {...} }`

## 🐛 Troubleshooting

### "AI estimation failed"
- Check server logs for detailed error
- Verify `LLAMA_API_KEY` is correct in `.env`
- Ensure `LLAMA_API_BASE` URL is correct
- Check API provider status (Groq console)

### "No route data"
- Make sure you plan route on Home page first
- Check browser console for errors
- Verify OSRM and Nominatim APIs are accessible

### "Save failed"
- Ensure you're logged in
- Check server is running
- Verify JWT token is valid

### Map not showing
- Check browser console for Leaflet errors
- Ensure internet connection (OSM tiles load from CDN)
- Verify Leaflet CSS is loaded

## 📝 Notes

- **Public API Rate Limits**: Nominatim, OSRM, and Overpass are free public services with rate limits. For production, consider self-hosting or paid alternatives.
- **AI Costs**: Groq offers generous free tier. Monitor usage in provider console.
- **Security**: Change `JWT_SECRET` in production. Never commit `.env` to version control.

## 🎯 Future Enhancements

- [ ] Multi-language support
- [ ] Currency conversion
- [ ] Weather integration
- [ ] Collaborative trip planning
- [ ] Export trip as PDF
- [ ] Mobile app (React Native)
- [ ] Real-time price tracking
- [ ] User reviews and ratings

## 📄 License

MIT License - feel free to use for personal or commercial projects.

## 🤝 Contributing

Contributions welcome! Please open an issue or PR.

---

**Enjoy planning your trips with AI! 🚀✈️🗺️**
