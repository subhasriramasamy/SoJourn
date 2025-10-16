import { Router } from 'express';
import axios from 'axios';
import { authRequired } from '../middleware/auth.js';

const router = Router();

// Estimates travel costs using a Llama-compatible Chat Completions API (OpenAI format)
router.post('/estimate', authRequired, async (req, res) => {
  const { route, params } = req.body; // route: {distance_km, legs:[{from,to,distance_km}]}, params: {people, days, transport}
  if (!route || !params) return res.status(400).json({ error: 'Missing route or params' });

  const base = process.env.LLAMA_API_BASE;
  const key = process.env.LLAMA_API_KEY;
  const model = process.env.LLAMA_MODEL;

  const prompt = `You are an expert travel cost estimator for trips in India. Analyze the route and parameters to provide accurate cost estimates in INR (Indian Rupees).

Route Details: ${JSON.stringify(route)}
Trip Parameters: ${JSON.stringify(params)}

Provide a detailed JSON response with the following structure:
{
  "total_cost": <number>,
  "breakdown": {
    "transport": <number>,
    "food": <number>,
    "hotel": <number>,
    "others": <number>
  },
  "suggested_itinerary_days": <number>,
  "notes": "<string with helpful tips>",
  "detailed_breakdown": {
    "transport_details": "<explanation of transport costs>",
    "food_details": "<explanation of food costs>",
    "hotel_details": "<explanation of hotel costs>",
    "others_details": "<explanation of other costs>"
  }
}

Cost Calculation Guidelines (BUDGET-FRIENDLY):
1. TRANSPORT (${params.transport}):
   - Car: ₹2-3 per km (fuel only, shared costs)
   - Train: ₹0.15-0.40 per km per person (Sleeper/General class)
   - Bus: ₹0.20-0.35 per km per person (Non-AC government buses)
   - Flight: ₹800-1500 per person (domestic, advance booking)

2. FOOD (${params.people} people, ${params.days} days):
   - Budget: ₹100-150 per person per day (street food, local dhabas)
   - Mid-range: ₹150-250 per person per day (basic restaurants)
   - Use budget pricing as default

3. HOTEL (${params.people} people, ${params.days} days):
   - Budget: ₹300-500 per room per night (budget hotels/lodges)
   - Mid-range: ₹500-800 per room per night (decent hotels)
   - Assume 2 people per room (if people > 2, add more rooms)
   - Use budget pricing as default

4. OTHERS (miscellaneous):
   - Entry fees: ₹20-100 per person per day (government monuments)
   - Local transport: ₹50-100 per day (auto, shared transport)
   - Shopping/souvenirs: ₹100-200 per person for entire trip
   - Snacks/beverages: ₹30-60 per person per day
   - Emergency buffer: 3-5% of subtotal

Distance: ${route.distance_km} km
Duration: ${params.days} days
People: ${params.people}

Return ONLY valid JSON with accurate calculations based on these guidelines.`;

  try {
    const resp = await axios.post(
      `${base.replace(/\/$/, '')}/chat/completions`,
      {
        model,
        messages: [
          { role: 'system', content: 'You are a precise estimator that only outputs valid JSON.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.2,
        response_format: { type: 'json_object' }
      },
      { headers: { Authorization: `Bearer ${key}` } }
    );

    const text = resp.data.choices?.[0]?.message?.content || '{}';
    const json = JSON.parse(text);
    res.json(json);
  } catch (e) {
    console.error('LLAMA API error', e.response?.data || e.message);
    res.status(500).json({ error: 'AI estimation failed' });
  }
});

export default router;
