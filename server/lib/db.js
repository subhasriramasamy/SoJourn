import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

let db;

export function getDB() {
  if (!db) {
    const dataDir = path.join(process.cwd(), 'data');
    if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
    db = new Database(path.join(dataDir, 'app.db'));
  }
  return db;
}

export function initDB() {
  const db = getDB();
  db.exec(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS trips (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      title TEXT,
      start_location TEXT,
      end_location TEXT,
      stops_json TEXT,
      params_json TEXT,
      estimate_json TEXT,
      created_at TEXT NOT NULL,
      FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
    );
    CREATE TABLE IF NOT EXISTS bookmarks (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      trip_id TEXT,
      name TEXT,
      type TEXT,
      url TEXT,
      lat REAL,
      lon REAL,
      created_at TEXT NOT NULL,
      FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY(trip_id) REFERENCES trips(id) ON DELETE CASCADE
    );
  `);
}
