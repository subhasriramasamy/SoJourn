import React from 'react'

export default function About() {
  return (
    <div className="container">
      <h1>About Travel Expense AI</h1>
      
      <div className="card">
        <h2>Our Mission</h2>
        <p>
          Travel Expense AI is your intelligent travel planning companion that combines the power of 
          artificial intelligence with comprehensive travel data to help you plan perfect trips within your budget.
        </p>
        <p>
          We believe that everyone deserves to explore the world without the stress of budget planning. 
          Our AI-powered platform makes it easy to estimate costs, discover amazing places, and create 
          memorable journeys.
        </p>
      </div>

      <div className="card">
        <h2>What We Offer</h2>
        <div className="grid">
          <div className="stat-card">
            <h3>AI Cost Estimation</h3>
            <p style={{fontSize: '14px', color: '#94a3b8', marginTop: '8px'}}>
              Get accurate trip cost breakdowns powered by advanced AI models
            </p>
          </div>
          <div className="stat-card">
            <h3>Smart Route Planning</h3>
            <p style={{fontSize: '14px', color: '#94a3b8', marginTop: '8px'}}>
              Plan optimal routes with multiple stops and real-time distance calculations
            </p>
          </div>
          <div className="stat-card">
            <h3>POI Discovery</h3>
            <p style={{fontSize: '14px', color: '#94a3b8', marginTop: '8px'}}>
              Discover restaurants, hotels, viewpoints, and attractions along your route
            </p>
          </div>
          <div className="stat-card">
            <h3>Trip History</h3>
            <p style={{fontSize: '14px', color: '#94a3b8', marginTop: '8px'}}>
              Save and revisit your planned trips with all details and bookmarks
            </p>
          </div>
          <div className="stat-card">
            <h3>Booking Integration</h3>
            <p style={{fontSize: '14px', color: '#94a3b8', marginTop: '8px'}}>
              Direct links to MakeMyTrip for seamless hotel and flight bookings
            </p>
          </div>
          <div className="stat-card">
            <h3>Open Source Maps</h3>
            <p style={{fontSize: '14px', color: '#94a3b8', marginTop: '8px'}}>
              Powered by OpenStreetMap, OSRM, and Overpass API
            </p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>Technology Stack</h2>
        <p>Built with modern, reliable technologies:</p>
        <ul style={{color: '#b0b0b0', lineHeight: '2'}}>
          <li><strong style={{color: '#ffffff'}}>Frontend:</strong> React, Vite, Leaflet Maps</li>
          <li><strong style={{color: '#ffffff'}}>Backend:</strong> Node.js, Express, SQLite</li>
          <li><strong style={{color: '#ffffff'}}>AI:</strong> Llama-compatible models (Groq, Together AI, OpenRouter)</li>
          <li><strong style={{color: '#ffffff'}}>Maps:</strong> OpenStreetMap, OSRM, Nominatim, Overpass API</li>
          <li><strong style={{color: '#ffffff'}}>Security:</strong> JWT authentication, bcrypt password hashing</li>
        </ul>
      </div>

      <div className="card">
        <h2>How It Works</h2>
        <div style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
          <div style={{display: 'flex', gap: '12px', alignItems: 'flex-start'}}>
            <div style={{
              background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
              color: 'white',
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              flexShrink: 0
            }}>1</div>
            <div>
              <h4 style={{marginBottom: '4px'}}>Plan Your Route</h4>
              <p style={{color: '#94a3b8', fontSize: '14px'}}>
                Enter your start location, destination, and any stops in between. 
                Our system will geocode locations and calculate the optimal route.
              </p>
            </div>
          </div>
          
          <div style={{display: 'flex', gap: '12px', alignItems: 'flex-start'}}>
            <div style={{
              background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
              color: 'white',
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              flexShrink: 0
            }}>2</div>
            <div>
              <h4 style={{marginBottom: '4px'}}>Set Trip Parameters</h4>
              <p style={{color: '#94a3b8', fontSize: '14px'}}>
                Choose your transport mode, number of travelers, and trip duration. 
                These parameters help our AI provide accurate cost estimates.
              </p>
            </div>
          </div>
          
          <div style={{display: 'flex', gap: '12px', alignItems: 'flex-start'}}>
            <div style={{
              background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
              color: 'white',
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              flexShrink: 0
            }}>3</div>
            <div>
              <h4 style={{marginBottom: '4px'}}>Get AI Estimates</h4>
              <p style={{color: '#94a3b8', fontSize: '14px'}}>
                Our AI analyzes your route and parameters to provide detailed cost breakdowns 
                for transport, food, accommodation, and other expenses.
              </p>
            </div>
          </div>
          
          <div style={{display: 'flex', gap: '12px', alignItems: 'flex-start'}}>
            <div style={{
              background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
              color: 'white',
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              flexShrink: 0
            }}>4</div>
            <div>
              <h4 style={{marginBottom: '4px'}}>Discover & Bookmark</h4>
              <p style={{color: '#94a3b8', fontSize: '14px'}}>
                Explore nearby restaurants, hotels, viewpoints, and attractions. 
                Bookmark your favorites to include in your trip plan.
              </p>
            </div>
          </div>
          
          <div style={{display: 'flex', gap: '12px', alignItems: 'flex-start'}}>
            <div style={{
              background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
              color: 'white',
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              flexShrink: 0
            }}>5</div>
            <div>
              <h4 style={{marginBottom: '4px'}}>Save & Book</h4>
              <p style={{color: '#94a3b8', fontSize: '14px'}}>
                Save your trip for future reference and use our booking links 
                to reserve hotels and flights on MakeMyTrip.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>Why Choose Us?</h2>
        <ul style={{color: '#b0b0b0', lineHeight: '2'}}>
          <li><strong style={{color: '#ffffff'}}>Free to use</strong> - No hidden charges or subscriptions</li>
          <li><strong style={{color: '#ffffff'}}>AI-powered accuracy</strong> - Intelligent cost estimation</li>
          <li><strong style={{color: '#ffffff'}}>Comprehensive data</strong> - Millions of POIs worldwide</li>
          <li><strong style={{color: '#ffffff'}}>Privacy focused</strong> - Your data stays secure</li>
          <li><strong style={{color: '#ffffff'}}>Open source maps</strong> - Community-driven, always updated</li>
          <li><strong style={{color: '#ffffff'}}>Mobile friendly</strong> - Plan on any device</li>
        </ul>
      </div>

      <div className="card" style={{textAlign: 'center'}}>
        <h2>Start Planning Your Next Adventure</h2>
        <p style={{color: '#94a3b8', marginBottom: '20px'}}>
          Join thousands of travelers who trust Travel Expense AI for their trip planning needs.
        </p>
        <a href="/" className="btn" style={{display: 'inline-flex', padding: '12px 32px'}}>
          Plan Your Trip Now →
        </a>
      </div>
    </div>
  )
}
