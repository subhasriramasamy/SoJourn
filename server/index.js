import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRouter from './routes/auth.js';
import tripsRouter from './routes/trips.js';
import poisRouter from './routes/pois.js';
import aiRouter from './routes/ai.js';
import { initDB } from './lib/db.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Init DB
initDB();

app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'travel-expense-ai', time: new Date().toISOString() });
});

app.use('/auth', authRouter);
app.use('/trips', tripsRouter);
app.use('/pois', poisRouter);
app.use('/ai', aiRouter);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
