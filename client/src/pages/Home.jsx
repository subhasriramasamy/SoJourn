import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import MapView from '../components/MapView.jsx'
import axios from 'axios'

export default function Home() {
  const nav = useNavigate()
  const token = localStorage.getItem('token')
  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')
  const [stops, setStops] = useState([''])
  const [waypoints, setWaypoints] = useState([])
  const [route, setRoute] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const addStop = () => setStops([...stops, ''])
  const removeStop = (i) => setStops(stops.filter((_, idx) => idx !== i))
  const updateStop = (i, val) => {
    const newStops = [...stops]
    newStops[i] = val
    setStops(newStops)
  }

  const geocode = async (address) => {
    const resp = await axios.get('https://nominatim.openstreetmap.org/search', {
      params: { q: address, format: 'json', limit: 1 }
    })
    if (resp.data.length === 0) throw new Error(`Location not found: ${address}`)
    return { name: resp.data[0].display_name, lat: parseFloat(resp.data[0].lat), lon: parseFloat(resp.data[0].lon) }
  }

  const planRoute = async () => {
    if (!start || !end) {
      setError('Please enter start and end locations')
      return
    }
    setLoading(true)
    setError('')
    try {
      const locations = [start, ...stops.filter(s => s.trim()), end]
      const geocoded = await Promise.all(locations.map(geocode))
      setWaypoints(geocoded)

      // Calculate route distance and duration
      const coordsStr = geocoded.map(w => `${w.lon},${w.lat}`).join(';')
      const osrmResp = await axios.get(`https://router.project-osrm.org/route/v1/driving/${coordsStr}?overview=false`)
      const routeData = osrmResp.data.routes?.[0]
      if (!routeData) throw new Error('Route calculation failed')

      const routeInfo = {
        waypoints: geocoded,
        distance_km: (routeData.distance / 1000).toFixed(1),
        duration_hours: (routeData.duration / 3600).toFixed(1)
      }
      setRoute(routeInfo)
      localStorage.setItem('tripRoute', JSON.stringify(routeInfo))
    } catch (e) {
      setError(e.message || 'Failed to plan route')
      console.error(e)
    }
    setLoading(false)
  }

  const goToDashboard = () => {
    if (!token) {
      nav('/login')
    } else if (route) {
      nav('/dashboard')
    } else {
      setError('Please plan your route first')
    }
  }

  return (
    <div className="container">
      <h1>🗺️ Plan Your Trip</h1>
      
      <div className="card">
        <h2>Route Planning</h2>
        {error && <div className="error">{error}</div>}
        
        <div className="form-group">
          <label>📍 Start Location</label>
          <input 
            type="text" 
            placeholder="e.g., Mumbai, India" 
            value={start} 
            onChange={e => setStart(e.target.value)}
          />
        </div>

        {stops.map((stop, i) => (
          <div key={i} className="form-group">
            <label>🛑 Stop {i + 1}</label>
            <div style={{display: 'flex', gap: '8px'}}>
              <input 
                type="text" 
                placeholder="e.g., Pune, India" 
                value={stop} 
                onChange={e => updateStop(i, e.target.value)}
                style={{flex: 1}}
              />
              <button 
                className="btn-secondary" 
                onClick={() => removeStop(i)}
                style={{padding: '8px 16px'}}
              >
                ✕
              </button>
            </div>
          </div>
        ))}

        <button 
          className="btn-secondary" 
          onClick={addStop}
          style={{width: '100%', marginBottom: '16px'}}
        >
          + Add Stop
        </button>

        <div className="form-group">
          <label>🏁 End Location</label>
          <input 
            type="text" 
            placeholder="e.g., Goa, India" 
            value={end} 
            onChange={e => setEnd(e.target.value)}
          />
        </div>

        <button 
          onClick={planRoute} 
          disabled={loading}
          style={{width: '100%', marginTop: '8px'}}
        >
          {loading ? '🔄 Planning Route...' : '🗺️ Show Route on Map'}
        </button>
      </div>

      {waypoints.length >= 2 && (
        <div className="card">
          <h2>📍 Route Map</h2>
          <MapView waypoints={waypoints} />
        </div>
      )}

      {route && (
        <div className="card">
          <h2>📊 Route Summary</h2>
          <div className="grid">
            <div className="stat-card">
              <h3>Distance</h3>
              <div className="value">{route.distance_km} km</div>
            </div>
            <div className="stat-card">
              <h3>Est. Duration</h3>
              <div className="value">{route.duration_hours} hrs</div>
            </div>
            <div className="stat-card">
              <h3>Waypoints</h3>
              <div className="value">{route.waypoints.length}</div>
            </div>
          </div>
          <div style={{marginTop: '16px'}}>
            <strong>Route:</strong> {route.waypoints.map(w => w.name.split(',')[0]).join(' → ')}
          </div>
          <button 
            onClick={goToDashboard}
            style={{width: '100%', marginTop: '16px'}}
          >
            ✨ Next: Plan Details & Get AI Estimate
          </button>
        </div>
      )}
    </div>
  )
}
