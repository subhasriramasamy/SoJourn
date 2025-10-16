import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiAuth } from '../api'

export default function Dashboard(){
  const [params, setParams] = useState({ transport: 'car', people: 2, days: 3 })
  const [route, setRoute] = useState(null)
  const [estimate, setEstimate] = useState(null)
  const [pois, setPois] = useState([])
  const [loading, setLoading] = useState(false)
  const [bookmarked, setBookmarked] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('restaurant')
  const [success, setSuccess] = useState('')
  const [selectedPOI, setSelectedPOI] = useState(null)
  const nav = useNavigate()

  useEffect(() => {
    // Load route from Home page
    const stored = localStorage.getItem('tripRoute')
    if (stored) {
      const data = JSON.parse(stored)
      setRoute(data)
      // Fetch POIs around destination
      if (data.waypoints?.length > 0) {
        const dest = data.waypoints[data.waypoints.length - 1]
        fetchPois(dest.lat, dest.lon)
      }
    }
  }, [])

  async function fetchPois(lat, lon, category = 'restaurant'){
    setLoading(true)
    try {
      const { data } = await apiAuth().get('/pois', { 
        params: { lat, lon, radius: 10000, categories: category } 
      })
      console.log(`Fetched ${data.elements?.length || 0} POIs for category: ${category}`)
      setPois(data.elements || [])
    } catch (e) { 
      console.error('POI fetch error:', e)
      setPois([])
    }
    setLoading(false)
  }

  const changePOICategory = (cat) => {
    setSelectedCategory(cat)
    if (route?.waypoints?.length > 0) {
      const dest = route.waypoints[route.waypoints.length - 1]
      fetchPois(dest.lat, dest.lon, cat)
    }
  }

  async function getEstimate(){
    if (!route) {
      alert('No route data. Please plan your route first.')
      nav('/')
      return
    }
    setLoading(true)
    try {
      const routePayload = {
        distance_km: parseFloat(route.distance_km),
        legs: route.waypoints.map((w, i) => ({
          from: w.name,
          to: route.waypoints[i+1]?.name || w.name,
          distance_km: i === 0 ? parseFloat(route.distance_km) : 0
        })).filter(l => l.to !== l.from)
      }
      const { data } = await apiAuth().post('/ai/estimate', { route: routePayload, params })
      setEstimate(data)
    } catch (e) { 
      console.error(e)
      alert('AI estimation failed. Check server logs and LLAMA API configuration.')
    }
    setLoading(false)
  }

  async function saveTrip(){
    if (!route || !estimate) {
      alert('Please get AI estimate first')
      return
    }
    try {
      const waypoints = route.waypoints || []
      // Get bookmarked POI details
      const bookmarkedPOIs = pois.filter(poi => bookmarked.includes(poi.id)).map(poi => ({
        name: getPOIName(poi),
        type: getPOIType(poi),
        lat: poi.lat || poi.center?.lat,
        lon: poi.lon || poi.center?.lon
      }))
      
      await apiAuth().post('/trips/save', {
        title: `${waypoints[0]?.name || 'Start'} to ${waypoints[waypoints.length-1]?.name || 'End'}`,
        start_location: waypoints[0]?.name || 'Start',
        end_location: waypoints[waypoints.length-1]?.name || 'End',
        stops: waypoints.slice(1, -1).map(w => w.name),
        params: { ...params, bookmarked: bookmarkedPOIs },
        estimate
      })
      setSuccess('Trip saved successfully!')
      setTimeout(() => setSuccess(''), 3000)
    } catch (e) { 
      alert('Save failed. Please login first.') 
    }
  }

  const toggleBookmark = (poi) => {
    const id = poi.id
    if (bookmarked.includes(id)) {
      setBookmarked(bookmarked.filter(b => b !== id))
    } else {
      setBookmarked([...bookmarked, id])
    }
  }

  const getPOIName = (poi) => {
    return poi.tags?.name || poi.tags?.amenity || poi.tags?.tourism || poi.tags?.natural || 'Unnamed Place'
  }

  const getPOIType = (poi) => {
    const type = poi.tags?.amenity || poi.tags?.tourism || poi.tags?.natural || poi.type
    // Capitalize and format the type nicely
    return type ? type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) : 'Place'
  }

  const mmtHotelSearch = () => {
    const destination = route?.waypoints?.[route.waypoints.length-1]?.name || 'India'
    // Extract city name from full address
    const city = destination.split(',')[0].trim()
    return `https://www.makemytrip.com/hotels/${encodeURIComponent(city.toLowerCase().replace(/\s+/g, '-'))}-hotels.html`
  }

  const mmtFlightSearch = () => {
    const origin = route?.waypoints?.[0]?.name?.split(',')[0]?.trim() || 'Delhi'
    const destination = route?.waypoints?.[route.waypoints.length-1]?.name?.split(',')[0]?.trim() || 'Mumbai'
    return `https://www.makemytrip.com/flights/`
  }

  if (!route) {
    return (
      <div className="container">
        <div className="card">
          <h2>⚠️ No Route Data</h2>
          <p>Please plan your route first on the Home page.</p>
          <button onClick={() => nav('/')}>Go to Home</button>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <h1>📊 Trip Dashboard</h1>
      
      {success && <div className="success">{success}</div>}

      {/* Route Summary */}
      <div className="card">
        <h2>Route Overview</h2>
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
            <div className="value">{route.waypoints?.length || 0}</div>
          </div>
        </div>
        <div style={{marginTop: '16px'}}>
          <strong>Route:</strong> {route.waypoints?.map(w => w.name).join(' → ')}
        </div>
      </div>

      {/* Trip Parameters */}
      <div className="card">
        <h2>Trip Details</h2>
        <div className="grid">
          <div className="form-group">
            <label>🚗 Transport Mode</label>
            <select value={params.transport} onChange={e=>{setParams(p=>({...p, transport: e.target.value})); setEstimate(null);}}>
              <option value="car">Car</option>
              <option value="train">Train</option>
              <option value="bus">Bus</option>
              <option value="flight">Flight</option>
            </select>
          </div>
          <div className="form-group">
            <label>👥 Number of People</label>
            <input type="number" min="1" value={params.people} onChange={e=>{setParams(p=>({...p, people: Number(e.target.value)})); setEstimate(null);}} />
          </div>
          <div className="form-group">
            <label>📅 Number of Days</label>
            <input type="number" min="1" value={params.days} onChange={e=>{setParams(p=>({...p, days: Number(e.target.value)})); setEstimate(null);}} />
          </div>
        </div>
        {estimate && (
          <div className="info" style={{marginTop: '12px', marginBottom: '12px'}}>
            ℹ️ Parameters changed. Click below to recalculate estimate.
          </div>
        )}
        <button onClick={getEstimate} disabled={loading} style={{width: '100%', marginTop: '16px'}}>
          {loading ? '🤖 AI is calculating...' : estimate ? '🔄 Recalculate Estimate' : '🤖 Get AI Cost Estimate'}
        </button>
      </div>

      {/* Cost Estimate */}
      {estimate && (
        <div className="card">
          <h2>💰 Cost Breakdown (AI Estimated)</h2>
          <div className="grid">
            <div className="stat-card" style={{gridColumn: 'span 2'}}>
              <h3>Total Estimated Cost</h3>
              <div className="value" style={{fontSize: '36px'}}>₹ {estimate.total_cost?.toLocaleString?.() || '—'}</div>
            </div>
            <div className="stat-card">
              <h3>🚗 Transport</h3>
              <div className="value">₹ {estimate.breakdown?.transport?.toLocaleString?.() || '—'}</div>
            </div>
            <div className="stat-card">
              <h3>🍽️ Food</h3>
              <div className="value">₹ {estimate.breakdown?.food?.toLocaleString?.() || '—'}</div>
            </div>
            <div className="stat-card">
              <h3>🏨 Hotel</h3>
              <div className="value">₹ {estimate.breakdown?.hotel?.toLocaleString?.() || '—'}</div>
            </div>
            <div className="stat-card">
              <h3>🎫 Others</h3>
              <div className="value">₹ {estimate.breakdown?.others?.toLocaleString?.() || '—'}</div>
            </div>
          </div>
          {estimate.notes && (
            <div className="info" style={{marginTop: '16px'}}>
              <strong>💡 AI Notes:</strong> {estimate.notes}
            </div>
          )}
          {estimate.suggested_itinerary_days && (
            <div style={{marginTop: '12px', color: '#94a3b8'}}>
              <strong>📅 Suggested Duration:</strong> {estimate.suggested_itinerary_days} days
            </div>
          )}
          
          {estimate.detailed_breakdown && (
            <div style={{marginTop: '20px', padding: '16px', background: 'rgba(14, 165, 233, 0.05)', borderRadius: '12px', border: '2px solid rgba(14, 165, 233, 0.2)'}}>
              <h3 style={{marginBottom: '12px', fontSize: '18px'}}>📋 Detailed Cost Breakdown</h3>
              
              {estimate.detailed_breakdown.transport_details && (
                <div style={{marginBottom: '12px', paddingBottom: '12px', borderBottom: '1px solid rgba(14, 165, 233, 0.2)'}}>
                  <strong style={{color: '#0369a1'}}>🚗 Transport:</strong>
                  <p style={{marginTop: '4px', fontSize: '14px', color: '#64748b'}}>{estimate.detailed_breakdown.transport_details}</p>
                </div>
              )}
              
              {estimate.detailed_breakdown.food_details && (
                <div style={{marginBottom: '12px', paddingBottom: '12px', borderBottom: '1px solid rgba(14, 165, 233, 0.2)'}}>
                  <strong style={{color: '#0369a1'}}>🍽️ Food:</strong>
                  <p style={{marginTop: '4px', fontSize: '14px', color: '#64748b'}}>{estimate.detailed_breakdown.food_details}</p>
                </div>
              )}
              
              {estimate.detailed_breakdown.hotel_details && (
                <div style={{marginBottom: '12px', paddingBottom: '12px', borderBottom: '1px solid rgba(14, 165, 233, 0.2)'}}>
                  <strong style={{color: '#0369a1'}}>🏨 Hotel:</strong>
                  <p style={{marginTop: '4px', fontSize: '14px', color: '#64748b'}}>{estimate.detailed_breakdown.hotel_details}</p>
                </div>
              )}
              
              {estimate.detailed_breakdown.others_details && (
                <div>
                  <strong style={{color: '#0369a1'}}>🎫 Others:</strong>
                  <p style={{marginTop: '4px', fontSize: '14px', color: '#64748b'}}>{estimate.detailed_breakdown.others_details}</p>
                </div>
              )}
            </div>
          )}
          
          <button onClick={saveTrip} style={{width: '100%', marginTop: '16px'}}>
            💾 Save Trip to History
          </button>
        </div>
      )}

      {/* Booking Links */}
      <div className="card">
        <h2>🔗 Book Hotels & Flights</h2>
        <div className="row">
          <a className="btn" href={mmtHotelSearch()} target="_blank" rel="noopener noreferrer" style={{flex: 1, justifyContent: 'center'}}>
            🏨 Search Hotels on MakeMyTrip
          </a>
          <a className="btn" href={mmtFlightSearch()} target="_blank" rel="noopener noreferrer" style={{flex: 1, justifyContent: 'center'}}>
            ✈️ Search Flights on MakeMyTrip
          </a>
        </div>
      </div>

      {/* POIs */}
      <div className="card">
        <h2>📍 Nearby Places of Interest</h2>
        <p style={{color: '#64748b', marginBottom: '16px', fontSize: '14px'}}>
          Discover amazing places near your destination
        </p>
        
        <div className="row" style={{marginBottom: '20px', flexWrap: 'wrap', gap: '8px'}}>
          <button 
            className={selectedCategory === 'restaurant' ? 'btn' : 'btn-secondary'}
            onClick={() => changePOICategory('restaurant')}
            style={{flex: '1 1 auto', minWidth: '120px'}}
          >
            🍽️ Restaurants
          </button>
          <button 
            className={selectedCategory === 'hotel' ? 'btn' : 'btn-secondary'}
            onClick={() => changePOICategory('hotel')}
            style={{flex: '1 1 auto', minWidth: '120px'}}
          >
            🏨 Hotels
          </button>
          <button 
            className={selectedCategory === 'viewpoint' ? 'btn' : 'btn-secondary'}
            onClick={() => changePOICategory('viewpoint')}
            style={{flex: '1 1 auto', minWidth: '120px'}}
          >
            🏞️ Viewpoints
          </button>
          <button 
            className={selectedCategory === 'place_of_worship' ? 'btn' : 'btn-secondary'}
            onClick={() => changePOICategory('place_of_worship')}
            style={{flex: '1 1 auto', minWidth: '120px'}}
          >
            🛕 Worship
          </button>
          <button 
            className={selectedCategory === 'petrol_bunk' ? 'btn' : 'btn-secondary'}
            onClick={() => changePOICategory('petrol_bunk')}
            style={{flex: '1 1 auto', minWidth: '120px'}}
          >
            ⛽ Petrol Bunks
          </button>
        </div>

        {loading && (
          <div style={{textAlign: 'center', padding: '40px', color: '#64748b'}}>
            <div className="spinner"></div>
            <p style={{marginTop: '16px'}}>Loading places...</p>
          </div>
        )}

        {!loading && pois.length === 0 && (
          <div style={{textAlign: 'center', padding: '40px', background: 'rgba(14, 165, 233, 0.05)', borderRadius: '12px'}}>
            <div style={{fontSize: '48px', marginBottom: '12px'}}>🔍</div>
            <p style={{color: '#64748b', fontSize: '16px', marginBottom: '8px'}}>No places found in this category</p>
            <p style={{color: '#94a3b8', fontSize: '14px'}}>Try selecting a different category or plan a route first</p>
          </div>
        )}

        {!loading && pois.length > 0 && (
          <div style={{marginBottom: '16px', padding: '12px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '8px', border: '2px solid rgba(16, 185, 129, 0.3)'}}>
            <strong style={{color: '#059669'}}>✓ Found {pois.length} {selectedCategory === 'place_of_worship' ? 'places of worship' : selectedCategory}s</strong>
            <span style={{color: '#64748b', marginLeft: '8px', fontSize: '14px'}}>
              (Showing top {Math.min(30, pois.length)})
            </span>
          </div>
        )}
        
        <div className="poi-grid">
          {pois.slice(0, 30).map((poi, i) => {
            const lat = poi.lat || poi.center?.lat
            const lon = poi.lon || poi.center?.lon
            
            // Enhanced image selection with multiple fallbacks
            const getImageUrl = () => {
              // First priority: OSM image tag
              if (poi.tags?.image) return poi.tags.image
              
              // Second priority: Wikimedia commons
              if (poi.tags?.wikimedia_commons) {
                const filename = poi.tags.wikimedia_commons.replace('File:', '')
                return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}?width=400`
              }
              
              // Use category-specific high-quality images with variety
              const categoryImages = {
                restaurant: [
                  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400&h=300&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=400&h=300&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&h=300&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1592861956120-e524fc739696?w=400&h=300&fit=crop&q=80'
                ],
                hotel: [
                  'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&h=300&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=400&h=300&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=300&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=300&fit=crop&q=80'
                ],
                viewpoint: [
                  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400&h=300&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&h=300&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=300&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400&h=300&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400&h=300&fit=crop&q=80'
                ],
                place_of_worship: [
                  'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?w=400&h=300&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=400&h=300&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400&h=300&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=400&h=300&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=400&h=300&fit=crop&q=80'
                ],
                petrol_bunk: [
                  'https://images.unsplash.com/photo-1545262810-77515befe149?w=400&h=300&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1529088746738-c1b6e3e43d4b?w=400&h=300&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=400&h=300&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1574169208507-84376144848b?w=400&h=300&fit=crop&q=80'
                ]
              }
              
              const defaultImage = 'https://images.unsplash.com/photo-1569163139394-de4798aa62b6?w=400&h=300&fit=crop&q=80'
              
              // Use different image for each POI in the same category
              const images = categoryImages[selectedCategory] || [defaultImage]
              return images[i % images.length]
            }
            
            const imageUrl = getImageUrl()
            
            return (
              <div key={i} className="poi-card">
                <div className="poi-image" style={{
                  backgroundImage: `url(${imageUrl})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  height: '180px',
                  borderRadius: '12px 12px 0 0',
                  position: 'relative',
                  backgroundColor: '#e2e8f0'
                }}
                onError={(e) => {
                  // Fallback to category image if external image fails
                  const fallbackImages = {
                    restaurant: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop&q=80',
                    hotel: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop&q=80',
                    viewpoint: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop&q=80',
                    place_of_worship: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?w=400&h=300&fit=crop&q=80',
                    petrol_bunk: 'https://images.unsplash.com/photo-1545262810-77515befe149?w=400&h=300&fit=crop&q=80'
                  }
                  e.target.style.backgroundImage = `url(${fallbackImages[selectedCategory] || 'https://images.unsplash.com/photo-1569163139394-de4798aa62b6?w=400&h=300&fit=crop&q=80'})`
                }}>
                  <div style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    background: 'rgba(0,0,0,0.6)',
                    padding: '4px 8px',
                    borderRadius: '6px',
                    fontSize: '11px',
                    color: '#fff'
                  }}>
                    {getPOIType(poi)}
                  </div>
                </div>
                <div style={{padding: '16px'}}>
                  <div className="poi-name" style={{marginBottom: '8px'}}>{getPOIName(poi)}</div>
                  
                  {poi.tags?.cuisine && (
                    <div style={{fontSize: '12px', color: '#94a3b8', marginBottom: '4px'}}>
                      🍽️ {poi.tags.cuisine}
                    </div>
                  )}
                  
                  {poi.tags?.phone && (
                    <div style={{fontSize: '12px', color: '#94a3b8', marginBottom: '4px'}}>
                      📞 {poi.tags.phone}
                    </div>
                  )}
                  
                  {poi.tags?.opening_hours && (
                    <div style={{fontSize: '12px', color: '#94a3b8', marginBottom: '4px'}}>
                      🕒 {poi.tags.opening_hours}
                    </div>
                  )}
                  
                  {(poi.tags?.['addr:street'] || poi.tags?.['addr:city']) && (
                    <div style={{fontSize: '12px', color: '#94a3b8', marginBottom: '8px'}}>
                      📍 {poi.tags?.['addr:street']}, {poi.tags?.['addr:city']}
                    </div>
                  )}
                  
                  <div style={{display: 'flex', gap: '8px', marginTop: '12px', flexWrap: 'wrap'}}>
                    <button 
                      className="btn-secondary"
                      onClick={() => setSelectedPOI(poi)}
                      style={{flex: 1, padding: '8px 12px', fontSize: '13px'}}
                    >
                      View Details
                    </button>
                    <button 
                      className={bookmarked.includes(poi.id) ? 'btn' : 'btn-secondary'}
                      onClick={() => toggleBookmark(poi)}
                      style={{padding: '8px 12px', fontSize: '13px'}}
                    >
                      {bookmarked.includes(poi.id) ? '⭐' : '☆'}
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {bookmarked.length > 0 && (
          <div className="info" style={{marginTop: '16px'}}>
            <strong>📌 You have bookmarked {bookmarked.length} place(s)</strong>
          </div>
        )}
      </div>

      {/* POI Detail Modal */}
      {selectedPOI && (
        <div className="modal-overlay" onClick={() => setSelectedPOI(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button 
              className="modal-close"
              onClick={() => setSelectedPOI(null)}
            >
              ✕
            </button>
            
            <div className="poi-detail-image" style={{
              backgroundImage: `url(${(() => {
                // Use same logic as POI cards for consistency
                if (selectedPOI.tags?.image) return selectedPOI.tags.image
                if (selectedPOI.tags?.wikimedia_commons) {
                  const filename = selectedPOI.tags.wikimedia_commons.replace('File:', '')
                  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}?width=800`
                }
                
                const categoryImages = {
                  restaurant: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=400&fit=crop&q=80',
                  hotel: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=400&fit=crop&q=80',
                  viewpoint: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop&q=80',
                  place_of_worship: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?w=800&h=400&fit=crop&q=80',
                  petrol_bunk: 'https://images.unsplash.com/photo-1545262810-77515befe149?w=800&h=400&fit=crop&q=80'
                }
                
                return categoryImages[selectedCategory] || 'https://images.unsplash.com/photo-1569163139394-de4798aa62b6?w=800&h=400&fit=crop&q=80'
              })()})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              height: '300px',
              borderRadius: '12px',
              marginBottom: '20px'
            }} />
            
            <h2>{getPOIName(selectedPOI)}</h2>
            <div className="badge" style={{marginBottom: '16px'}}>{getPOIType(selectedPOI)}</div>
            
            <div className="poi-details">
              {selectedPOI.tags?.cuisine && (
                <div className="detail-row">
                  <strong>🍽️ Cuisine:</strong> {selectedPOI.tags.cuisine}
                </div>
              )}
              
              {selectedPOI.tags?.phone && (
                <div className="detail-row">
                  <strong>📞 Phone:</strong> <a href={`tel:${selectedPOI.tags.phone}`}>{selectedPOI.tags.phone}</a>
                </div>
              )}
              
              {selectedPOI.tags?.email && (
                <div className="detail-row">
                  <strong>📧 Email:</strong> <a href={`mailto:${selectedPOI.tags.email}`}>{selectedPOI.tags.email}</a>
                </div>
              )}
              
              {selectedPOI.tags?.website && (
                <div className="detail-row">
                  <strong>🌐 Website:</strong> <a href={selectedPOI.tags.website} target="_blank" rel="noopener noreferrer">{selectedPOI.tags.website}</a>
                </div>
              )}
              
              {selectedPOI.tags?.opening_hours && (
                <div className="detail-row">
                  <strong>🕒 Hours:</strong> {selectedPOI.tags.opening_hours}
                </div>
              )}
              
              {(selectedPOI.tags?.['addr:street'] || selectedPOI.tags?.['addr:city']) && (
                <div className="detail-row">
                  <strong>📍 Address:</strong> {selectedPOI.tags?.['addr:housenumber']} {selectedPOI.tags?.['addr:street']}, {selectedPOI.tags?.['addr:city']}, {selectedPOI.tags?.['addr:postcode']}
                </div>
              )}
              
              {selectedPOI.tags?.description && (
                <div className="detail-row">
                  <strong>ℹ️ Description:</strong> {selectedPOI.tags.description}
                </div>
              )}
              
              {selectedPOI.tags?.wheelchair && (
                <div className="detail-row">
                  <strong>♿ Wheelchair Access:</strong> {selectedPOI.tags.wheelchair === 'yes' ? '✅ Yes' : '❌ No'}
                </div>
              )}
              
              {selectedPOI.tags?.internet_access && (
                <div className="detail-row">
                  <strong>📶 WiFi:</strong> {selectedPOI.tags.internet_access}
                </div>
              )}
              
              {(selectedPOI.lat || selectedPOI.center?.lat) && (
                <div className="detail-row">
                  <strong>🗺️ Coordinates:</strong> {selectedPOI.lat || selectedPOI.center?.lat}, {selectedPOI.lon || selectedPOI.center?.lon}
                  <a 
                    href={`https://www.google.com/maps?q=${selectedPOI.lat || selectedPOI.center?.lat},${selectedPOI.lon || selectedPOI.center?.lon}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{marginLeft: '8px'}}
                  >
                    Open in Maps
                  </a>
                </div>
              )}
            </div>
            
            <div style={{marginTop: '20px', display: 'flex', gap: '12px'}}>
              <button 
                className={bookmarked.includes(selectedPOI.id) ? 'btn' : 'btn-secondary'}
                onClick={() => toggleBookmark(selectedPOI)}
                style={{flex: 1}}
              >
                {bookmarked.includes(selectedPOI.id) ? '⭐ Bookmarked' : '⭐ Bookmark'}
              </button>
              {selectedPOI.tags?.website && (
                <a 
                  className="btn"
                  href={selectedPOI.tags.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{flex: 1, textAlign: 'center'}}
                >
                  Visit Website
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
