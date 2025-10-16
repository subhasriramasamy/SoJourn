import { Router } from 'express';
import axios from 'axios';
import { authRequired } from '../middleware/auth.js';

const router = Router();

// Fetch POIs around a point using Overpass API
// Query params: lat, lon, radius (meters), categories (comma-separated: restaurant,hotel,place_of_worship,viewpoint,petrol_bunk)
router.get('/', authRequired, async (req, res) => {
  const { lat, lon, radius = 10000, categories = 'restaurant,hotel,viewpoint,place_of_worship,petrol_bunk' } = req.query;
  if (!lat || !lon) return res.status(400).json({ error: 'lat/lon required' });

  const catToOsm = {
    restaurant: ['amenity=restaurant', 'amenity=cafe', 'amenity=fast_food'],
    hotel: ['tourism=hotel', 'tourism=motel', 'tourism=guest_house', 'tourism=hostel'],
    viewpoint: ['tourism=viewpoint', 'tourism=attraction', 'natural=peak', 'natural=beach'],
    place_of_worship: ['amenity=place_of_worship'],
    petrol_bunk: ['amenity=fuel', 'amenity=charging_station']
  };
  
  const selectedCategories = String(categories).split(',').map(c => c.trim()).filter(Boolean);
  const selected = selectedCategories.flatMap(c => catToOsm[c] || []).filter(Boolean);
  
  if (selected.length === 0) return res.json({ elements: [] });

  const around = `around:${radius},${lat},${lon}`;
  const query = `[out:json][timeout:30];(${selected.map(s => `node[${s}](${around});way[${s}](${around});relation[${s}](${around});`).join('')});out center 100;`;

  try {
    const resp = await axios.post('https://overpass-api.de/api/interpreter', query, {
      headers: { 'Content-Type': 'text/plain' }
    });
    res.json(resp.data);
  } catch (e) {
    console.error('Overpass error', e.response?.data || e.message);
    res.status(500).json({ error: 'POI fetch failed' });
  }
});

export default router;
