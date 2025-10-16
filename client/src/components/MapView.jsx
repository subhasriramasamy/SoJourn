import React, { useEffect, useRef } from 'react'
import L from 'leaflet'

export default function MapView({ waypoints = [] }){
  const mapRef = useRef(null)
  const layerRef = useRef(null)

  // Initialize map once on mount
  useEffect(() => {
    if (!mapRef.current) {
      try {
        mapRef.current = L.map('map', { center: [20.5937, 78.9629], zoom: 5 })
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; OpenStreetMap contributors'
        }).addTo(mapRef.current)
      } catch (error) {
        console.error('Map initialization error:', error)
      }
    }

    // Cleanup on unmount
    return () => {
      if (mapRef.current) {
        mapRef.current.remove()
        mapRef.current = null
      }
    }
  }, [])

  // Update waypoints when they change
  useEffect(() => {
    if (!mapRef.current) return

    if (layerRef.current) {
      mapRef.current.removeLayer(layerRef.current)
      layerRef.current = null
    }

    if (waypoints.length >= 2) {
      const coords = waypoints.map(w => [w.lat, w.lon])
      const group = L.featureGroup(coords.map(c => L.marker(c)))
      group.addTo(mapRef.current)
      mapRef.current.fitBounds(group.getBounds().pad(0.2))

      // Fetch route from OSRM demo server
      const coordsStr = waypoints.map(w => `${w.lon},${w.lat}`).join(';')
      fetch(`https://router.project-osrm.org/route/v1/driving/${coordsStr}?overview=full&geometries=geojson`)
        .then(r => r.json())
        .then(data => {
          const route = data.routes?.[0]
          if (route) {
            layerRef.current = L.geoJSON(route.geometry, { style: { color: 'blue', weight: 4 } })
            layerRef.current.addTo(mapRef.current)
          }
        }).catch(error => {
          console.error('Route fetch error:', error)
        })
    }
  }, [waypoints])

  return <div id="map" style={{ height: '400px', width: '100%', borderRadius: 8 }} />
}
