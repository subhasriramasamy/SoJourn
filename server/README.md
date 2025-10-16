# Travel Expense AI - Server

- Express + SQLite (better-sqlite3)
- JWT auth
- Overpass (POIs), Llama-compatible AI estimates

## Setup

1. Copy `.env.example` to `.env` and set values:
```
PORT=5000
JWT_SECRET=your_secret
LLAMA_API_BASE=https://api.groq.com/openai/v1  # or Together/Triton/OpenRouter etc
LLAMA_API_KEY=...
LLAMA_MODEL=llama-3.1-8b-instruct  # provider-specific
```

2. Install deps and run:
```
npm install
npm run dev
```

## Routes
- POST /auth/signup {email,password}
- POST /auth/login {email,password}
- GET /trips (auth)
- POST /trips/save (auth)
- GET /trips/:id (auth)
- GET /trips/history/all (auth)
- GET /pois?lat=..&lon=..&radius=&categories= (auth)
- POST /ai/estimate {route,params} (auth)
