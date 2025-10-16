import React, { useEffect, useState } from 'react'
import { apiAuth } from '../api'

export default function Profile(){
  const [history, setHistory] = useState([])
  const [selectedTrip, setSelectedTrip] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadHistory()
  }, [])

  const loadHistory = async () => {
    try {
      const { data } = await apiAuth().get('/trips/history/all')
      setHistory(data)
    } catch (e) {
      console.error(e)
    }
    setLoading(false)
  }

  const viewTrip = async (id) => {
    try {
      const { data } = await apiAuth().get(`/trips/${id}`)
      setSelectedTrip(data)
    } catch (e) {
      console.error(e)
      alert('Failed to load trip details')
    }
  }

  return (
    <div className="container">
      <h1>👤 Profile & Trip History</h1>
      
      <div className="card">
        <h2>📜 Your Trip History</h2>
        {loading && <div className="spinner"></div>}
        
        {!loading && history.length === 0 && (
          <p style={{color: '#94a3b8'}}>No trips saved yet. Plan your first trip!</p>
        )}
        
        {!loading && history.length > 0 && (
          <ul className="poi-list">
            {history.map(trip => (
              <li key={trip.id} className="poi-item">
                <div>
                  <div className="poi-name">{trip.title}</div>
                  <div className="poi-type">
                    {new Date(trip.created_at).toLocaleDateString('en-IN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </div>
                </div>
                <button onClick={() => viewTrip(trip.id)} className="btn">
                  View Details
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {selectedTrip && (
        <div className="card">
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <h2>📋 Trip Details</h2>
            <button className="btn-secondary" onClick={() => setSelectedTrip(null)}>Close</button>
          </div>
          
          <div style={{marginTop: '16px'}}>
            <h3>{selectedTrip.title}</h3>
            <p><strong>From:</strong> {selectedTrip.start_location}</p>
            <p><strong>To:</strong> {selectedTrip.end_location}</p>
            
            {selectedTrip.stops_json && JSON.parse(selectedTrip.stops_json).length > 0 && (
              <p><strong>Stops:</strong> {JSON.parse(selectedTrip.stops_json).join(', ')}</p>
            )}
            
            {selectedTrip.params_json && (
              <div style={{marginTop: '16px'}}>
                <h3>Trip Parameters</h3>
                <div className="grid">
                  <div className="stat-card">
                    <h3>Transport</h3>
                    <div className="value" style={{fontSize: '18px'}}>
                      {JSON.parse(selectedTrip.params_json).transport}
                    </div>
                  </div>
                  <div className="stat-card">
                    <h3>People</h3>
                    <div className="value" style={{fontSize: '18px'}}>
                      {JSON.parse(selectedTrip.params_json).people}
                    </div>
                  </div>
                  <div className="stat-card">
                    <h3>Days</h3>
                    <div className="value" style={{fontSize: '18px'}}>
                      {JSON.parse(selectedTrip.params_json).days}
                    </div>
                  </div>
                </div>
                
                {JSON.parse(selectedTrip.params_json).bookmarked?.length > 0 && (
                  <div style={{marginTop: '16px'}}>
                    <h4>📌 Bookmarked Places ({JSON.parse(selectedTrip.params_json).bookmarked.length})</h4>
                    <ul className="poi-list">
                      {JSON.parse(selectedTrip.params_json).bookmarked.map((poi, i) => (
                        <li key={i} className="poi-item">
                          <div>
                            <div className="poi-name">{poi.name}</div>
                            <div className="poi-type">{poi.type}</div>
                          </div>
                          {poi.lat && poi.lon && (
                            <a 
                              href={`https://www.google.com/maps?q=${poi.lat},${poi.lon}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-secondary"
                              style={{padding: '8px 12px', fontSize: '13px'}}
                            >
                              View on Map
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
            
            {selectedTrip.estimate_json && (
              <div style={{marginTop: '16px'}}>
                <h3>Cost Estimate</h3>
                <div className="grid">
                  {(() => {
                    const est = JSON.parse(selectedTrip.estimate_json)
                    return (
                      <>
                        <div className="stat-card" style={{gridColumn: 'span 2'}}>
                          <h3>Total Cost</h3>
                          <div className="value">₹ {est.total_cost?.toLocaleString?.() || '—'}</div>
                        </div>
                        <div className="stat-card">
                          <h3>Transport</h3>
                          <div className="value" style={{fontSize: '18px'}}>
                            ₹ {est.breakdown?.transport?.toLocaleString?.() || '—'}
                          </div>
                        </div>
                        <div className="stat-card">
                          <h3>Food</h3>
                          <div className="value" style={{fontSize: '18px'}}>
                            ₹ {est.breakdown?.food?.toLocaleString?.() || '—'}
                          </div>
                        </div>
                        <div className="stat-card">
                          <h3>Hotel</h3>
                          <div className="value" style={{fontSize: '18px'}}>
                            ₹ {est.breakdown?.hotel?.toLocaleString?.() || '—'}
                          </div>
                        </div>
                        <div className="stat-card">
                          <h3>Others</h3>
                          <div className="value" style={{fontSize: '18px'}}>
                            ₹ {est.breakdown?.others?.toLocaleString?.() || '—'}
                          </div>
                        </div>
                      </>
                    )
                  })()}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
