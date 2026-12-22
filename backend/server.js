const express = require('express');
const { Pool } = require('pg');

const PORT = process.env.PORT || 3000;
const DATABASE_URL = process.env.DATABASE_URL;

const app = express();
app.use(express.json());

// Simple CORS so the Expo web build (different origin in Dockploy) can call the API.
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

let pool = null;
let dbReady = false;

if (DATABASE_URL) {
  pool = new Pool({ connectionString: DATABASE_URL });
  pool.on('error', (err) => console.error('Unexpected pool error:', err.message));
} else {
  console.warn('DATABASE_URL is not set - running with fallback responses.');
}

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS welcome_messages (
      id SERIAL PRIMARY KEY,
      message TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
    CREATE TABLE IF NOT EXISTS visits (
      id SERIAL PRIMARY KEY,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
  `);
  const { rowCount } = await pool.query('SELECT 1 FROM welcome_messages LIMIT 1');
  if (rowCount === 0) {
    await pool.query('INSERT INTO welcome_messages (message) VALUES ($1)', [
      'Welcome to AI Axiss Inc',
    ]);
  }
  dbReady = true;
  console.log('Database connected, tables ready.');
}

// Keep retrying in the background instead of crashing before the DB/env is wired up.
function initDbWithRetry() {
  if (!pool) return;
  initDb().catch((err) => {
    dbReady = false;
    console.error('Database init failed, retrying in 5s:', err.message);
    setTimeout(initDbWithRetry, 5000);
  });
}
initDbWithRetry();

async function getWelcome() {
  const [{ rows: messages }, { rows: counts }] = await Promise.all([
    pool.query('SELECT message FROM welcome_messages ORDER BY created_at DESC, id DESC LIMIT 1'),
    pool.query('SELECT COUNT(*)::int AS visits FROM visits'),
  ]);
  return {
    message: messages[0]?.message || 'Welcome to AI Axiss Inc',
    visits: counts[0]?.visits || 0,
    source: 'database',
  };
}

const FALLBACK = { message: 'Welcome to AI Axiss Inc', visits: 0, source: 'fallback' };

app.get('/health', (req, res) => {
  res.json({ status: 'ok', database: pool ? (dbReady ? 'connected' : 'connecting') : 'not-configured' });
});

app.get('/api/welcome', async (req, res) => {
  if (!pool || !dbReady) return res.json(FALLBACK);
  try {
    res.json(await getWelcome());
  } catch (err) {
    console.error('GET /api/welcome failed:', err.message);
    res.json(FALLBACK);
  }
});

app.post('/api/welcome/visit', async (req, res) => {
  if (!pool || !dbReady) return res.json(FALLBACK);
  try {
    await pool.query('INSERT INTO visits DEFAULT VALUES');
    res.json(await getWelcome());
  } catch (err) {
    console.error('POST /api/welcome/visit failed:', err.message);
    res.json(FALLBACK);
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`AI Axiss Inc backend listening on port ${PORT}`);
});
