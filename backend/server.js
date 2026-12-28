const express = require('express');
const fs = require('fs');
const path = require('path');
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


// ---- News posts -----------------------------------------------------------
// Posts are JSON files in backend/content/posts (one file per post, named <slug>.json).
// Shape: { slug, title, category, summary, source_name, source_url, published_at }
// The weekly news job adds files there; no database or token is involved.
const POSTS_DIR = path.join(__dirname, 'content', 'posts');
const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,120}$/;

function loadPosts() {
  let files = [];
  try {
    files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith('.json'));
  } catch {
    return [];
  }
  const posts = [];
  for (const file of files) {
    try {
      const post = JSON.parse(fs.readFileSync(path.join(POSTS_DIR, file), 'utf8'));
      if (post && SLUG_RE.test(post.slug || '') && post.title && post.published_at) posts.push(post);
    } catch (err) {
      console.error(`Skipping unreadable post ${file}:`, err.message);
    }
  }
  return posts.sort((a, b) => String(b.published_at).localeCompare(String(a.published_at)));
}

app.get('/api/posts', (req, res) => {
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 20, 1), 100);
  res.json({ posts: loadPosts().slice(0, limit) });
});

app.get('/api/posts/:slug', (req, res) => {
  const post = SLUG_RE.test(req.params.slug) && loadPosts().find((p) => p.slug === req.params.slug);
  if (!post) return res.status(404).json({ error: 'not found' });
  res.json(post);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`AI Axiss Inc backend listening on port ${PORT}`);
});
