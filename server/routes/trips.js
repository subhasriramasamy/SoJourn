import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { getDB } from '../lib/db.js';
import { authRequired } from '../middleware/auth.js';

const router = Router();

router.get('/', authRequired, (req, res) => {
  const db = getDB();
  const trips = db.prepare('SELECT * FROM trips WHERE user_id = ? ORDER BY created_at DESC').all(req.user.id);
  res.json(trips);
});

router.get('/:id', authRequired, (req, res) => {
  const db = getDB();
  const trip = db.prepare('SELECT * FROM trips WHERE id = ? AND user_id = ?').get(req.params.id, req.user.id);
  if (!trip) return res.status(404).json({ error: 'Not found' });
  res.json(trip);
});

router.post('/save', authRequired, (req, res) => {
  const db = getDB();
  const { title, start_location, end_location, stops = [], params = {}, estimate = {} } = req.body;
  const id = uuidv4();
  db.prepare('INSERT INTO trips (id, user_id, title, start_location, end_location, stops_json, params_json, estimate_json, created_at) VALUES (?,?,?,?,?,?,?,?,?)')
    .run(id, req.user.id, title || 'Trip', start_location, end_location, JSON.stringify(stops), JSON.stringify(params), JSON.stringify(estimate), new Date().toISOString());
  const trip = db.prepare('SELECT * FROM trips WHERE id = ?').get(id);
  res.json(trip);
});

router.get('/history/all', authRequired, (req, res) => {
  const db = getDB();
  const trips = db.prepare('SELECT id, title, created_at FROM trips WHERE user_id = ? ORDER BY created_at DESC').all(req.user.id);
  res.json(trips);
});

export default router;
