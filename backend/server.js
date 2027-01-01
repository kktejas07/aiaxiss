const express = require('express');
const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { Pool } = require('pg');

const PORT = process.env.PORT || 3000;
const DATABASE_URL = process.env.DATABASE_URL;

const app = express();
// How many proxies sit in front of this server. Dokploy's Traefik is one; for a CDN see .env.example.
// Express then takes the visitor's address (req.ip) from the proxy, not from whatever the caller sent.
const hops = Number(process.env.TRUST_PROXY || 1);
app.set('trust proxy', Number.isInteger(hops) && hops >= 0 ? hops : 1);
// Job applications carry a resume (base64 in JSON), so that one route gets a larger body limit.
const smallJson = express.json({ limit: '50kb' });
const applyJson = express.json({ limit: '8mb' });
app.use((req, res, next) => (req.path === '/api/apply' ? applyJson : smallJson)(req, res, next));

// The website lives on another address, so its public routes allow other origins. Everything else, such as
// the routes the inbox page uses, answers only pages served from here.
const PUBLIC_API = /^\/(health|api\/(contact|apply|welcome|posts))(\/|$)/;
app.use((req, res, next) => {
  if (!PUBLIC_API.test(req.path)) return next();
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
    CREATE TABLE IF NOT EXISTS applications (
      id SERIAL PRIMARY KEY,
      job_id TEXT,
      job_title TEXT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      linkedin TEXT,
      note TEXT,
      resume_name TEXT NOT NULL,
      resume_type TEXT NOT NULL,
      resume BYTEA NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
    CREATE TABLE IF NOT EXISTS enquiries (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      company TEXT,
      email TEXT NOT NULL,
      need TEXT,
      message TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
    ALTER TABLE enquiries ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'new';
    ALTER TABLE applications ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'new';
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

// ---- Website contact form -------------------------------------------------
// Stores each enquiry from the website in the `enquiries` table.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clean = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

// Very small in-memory limiter: at most 5 enquiries and 5 applications per IP every 10 minutes.
const recent = new Map();
function tooMany(kind, ip) {
  const key = `${kind} ${ip}`;
  const now = Date.now();
  const hits = (recent.get(key) || []).filter((t) => now - t < 10 * 60 * 1000);
  hits.push(now);
  recent.set(key, hits);
  if (recent.size > 5000) recent.clear();
  return hits.length > 5;
}

// Emails each saved enquiry to ENQUIRY_TO. Off until SMTP_HOST is set.
const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env;
const SMTP_PORT = Number(process.env.SMTP_PORT) || 587;
const ENQUIRY_TO = process.env.ENQUIRY_TO || 'hr@aiaxiss.com';
const MAIL_FROM = process.env.MAIL_FROM || 'hr@aiaxiss.com';
const mailer = SMTP_HOST
  ? nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      secure: SMTP_PORT === 465,
      requireTLS: !!SMTP_USER, // never send the password over an unencrypted connection
      auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 20000,
    })
  : null;
if (!mailer) console.warn('SMTP_HOST is not set - enquiries are saved but not emailed.');

// The enquiry is already saved when this runs, so a mail problem is logged and never shown to the visitor.
async function emailEnquiry(id, { name, company, email, need, message }) {
  if (!mailer) return;
  try {
    await mailer.sendMail({
      from: { name: 'AI AXISS website', address: MAIL_FROM },
      to: ENQUIRY_TO,
      replyTo: { name, address: email },
      subject: `Website enquiry: ${need || 'no topic'}`,
      text: `Name: ${name}\nCompany: ${company || '-'}\nEmail: ${email}\nNeed: ${need || '-'}\n\n${message || '(no message)'}\n\nEnquiry number ${id}. Reply to this email to answer ${name}.`,
    });
  } catch (err) {
    console.error(`Emailing enquiry ${id} failed (it is saved in the database):`, err.message);
  }
}

app.post('/api/contact', async (req, res) => {
  const body = req.body || {};
  // "website" is a hidden field real visitors never fill in; bots do.
  if (clean(body.website, 200)) return res.json({ ok: true });
  const name = clean(body.name, 200);
  const email = clean(body.email, 320);
  const company = clean(body.company, 200);
  const need = clean(body.need, 200);
  const message = clean(body.message, 5000);
  if (!name || !EMAIL_RE.test(email)) {
    return res.status(400).json({ ok: false, error: 'Name and a valid email are required.' });
  }
  if (tooMany('contact', req.ip)) return res.status(429).json({ ok: false, error: 'Too many messages. Please wait 10 minutes and try again.' });
  if (!pool || !dbReady) return res.status(503).json({ ok: false, error: 'Not available right now.' });
  try {
    const { rows } = await pool.query(
      'INSERT INTO enquiries (name, company, email, need, message) VALUES ($1, $2, $3, $4, $5) RETURNING id',
      [name, company || null, email, need || null, message || null]
    );
    console.log(`New enquiry ${rows[0].id}`);
    res.json({ ok: true });
    emailEnquiry(rows[0].id, { name, company, email, need, message });
  } catch (err) {
    console.error('POST /api/contact failed:', err.message);
    res.status(500).json({ ok: false, error: 'Could not save your message.' });
  }
});

// ---- Job applications ------------------------------------------------------
// Saves each application with its resume in the `applications` table and, when SMTP is
// configured, emails it to ENQUIRY_TO with the resume attached.

const RESUME_MAX = 5 * 1024 * 1024;
// Allowed resume types, checked against the first bytes of the file, not just its name.
const RESUME_TYPES = [
  { ext: 'pdf', mime: 'application/pdf', magic: [0x25, 0x50, 0x44, 0x46] },
  { ext: 'docx', mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', magic: [0x50, 0x4b, 0x03, 0x04] },
  { ext: 'doc', mime: 'application/msword', magic: [0xd0, 0xcf, 0x11, 0xe0] },
];

app.post('/api/apply', async (req, res) => {
  const body = req.body || {};
  if (clean(body.website, 200)) return res.json({ ok: true });
  const name = clean(body.name, 200);
  const email = clean(body.email, 320);
  const phone = clean(body.phone, 50);
  const linkedin = clean(body.linkedin, 300);
  const note = clean(body.note, 3000);
  const jobId = clean(body.jobId, 100);
  const jobTitle = clean(body.jobTitle, 200);
  const resumeName = clean(body.resumeName, 200).normalize('NFC').replace(/[^\p{L}\p{M}\p{N}_.\- ()]/gu, '_');
  if (!name || !EMAIL_RE.test(email)) return res.status(400).json({ ok: false, error: 'Name and a valid email are required.' });
  if (typeof body.resume !== 'string' || !resumeName) return res.status(400).json({ ok: false, error: 'Attach your resume.' });
  const file = Buffer.from(body.resume, 'base64');
  const ext = resumeName.split('.').pop().toLowerCase();
  const type = RESUME_TYPES.find((t) => t.ext === ext && t.magic.every((b, i) => file[i] === b));
  if (!type) return res.status(400).json({ ok: false, error: 'Resume must be a PDF, DOC or DOCX file.' });
  if (file.length === 0 || file.length > RESUME_MAX) return res.status(400).json({ ok: false, error: 'Resume must be 5 MB or smaller.' });
  if (tooMany('apply', req.ip)) return res.status(429).json({ ok: false, error: 'Too many applications from your network. Please wait 10 minutes and try again.' });
  if (!pool || !dbReady) return res.status(503).json({ ok: false, error: 'Not available right now.' });
  try {
    const { rows } = await pool.query(
      `INSERT INTO applications (job_id, job_title, name, email, phone, linkedin, note, resume_name, resume_type, resume)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING id`,
      [jobId || null, jobTitle || null, name, email, phone || null, linkedin || null, note || null, resumeName, type.mime, file]
    );
    console.log(`New application ${rows[0].id}`);
    res.json({ ok: true });
    if (mailer) {
      mailer.sendMail({
        from: { name: 'AI AXISS website', address: MAIL_FROM },
        to: ENQUIRY_TO,
        replyTo: { name, address: email },
        subject: `Job application: ${jobTitle || 'General application'}`,
        text: `Role: ${jobTitle || 'General application'}\nName: ${name}\nEmail: ${email}\nPhone: ${phone || '-'}\nLinkedIn: ${linkedin || '-'}\n\n${note || '(no note)'}\n\nApplication number ${rows[0].id}. The resume is attached.`,
        attachments: [{ filename: resumeName, content: file, contentType: type.mime }],
      }).catch((err) => console.error(`Emailing application ${rows[0].id} failed (it is saved in the database):`, err.message));
    }
  } catch (err) {
    console.error('POST /api/apply failed:', err.message);
    res.status(500).json({ ok: false, error: 'Could not save your application.' });
  }
});

// List applications (without the files) and download one resume. Both need ADMIN_TOKEN.
// After 20 wrong tokens in 10 minutes an address has to wait, even with the right one.
// A token shorter than 32 characters is ignored, so these routes stay closed until a longer one is set.
const ADMIN_TOKEN = (process.env.ADMIN_TOKEN || '').length >= 32 ? process.env.ADMIN_TOKEN : '';
if (process.env.ADMIN_TOKEN && !ADMIN_TOKEN) console.warn('ADMIN_TOKEN is shorter than 32 characters - the inbox stays closed. Create one with: openssl rand -hex 32');
const FAIL_WINDOW = 10 * 60 * 1000;
const failures = new Map();
const sha = (v) => crypto.createHash('sha256').update(v).digest();
function requireAdmin(req, res, next) {
  const now = Date.now();
  let f = failures.get(req.ip);
  if (f && now - f.since >= FAIL_WINDOW) { failures.delete(req.ip); f = undefined; }
  if (f && f.count >= 20) return res.sendStatus(429);
  if (ADMIN_TOKEN && crypto.timingSafeEqual(sha(req.headers.authorization || ''), sha(`Bearer ${ADMIN_TOKEN}`))) return next();
  if (!req.headers.authorization) return res.sendStatus(401); // not an attempt, so not counted
  if (failures.size > 5000) for (const [ip, x] of failures) if (now - x.since >= FAIL_WINDOW) failures.delete(ip);
  failures.set(req.ip, { since: f ? f.since : now, count: f ? f.count + 1 : 1 });
  res.sendStatus(401);
}
app.get('/api/applications', requireAdmin, async (req, res) => {
  if (!pool || !dbReady) return res.status(503).json({ ok: false });
  try {
    const { rows } = await pool.query('SELECT id, job_id, job_title, name, email, phone, linkedin, note, resume_name, status, created_at FROM applications ORDER BY created_at DESC LIMIT 500');
    res.json(rows);
  } catch (err) {
    console.error('GET /api/applications failed:', err.message);
    res.status(500).json({ ok: false });
  }
});
app.get('/api/applications/:id/resume', requireAdmin, async (req, res) => {
  if (!pool || !dbReady) return res.status(503).json({ ok: false });
  try {
    const { rows } = await pool.query('SELECT resume_name, resume_type, resume FROM applications WHERE id = $1', [Number(req.params.id) || 0]);
    if (!rows[0]) return res.sendStatus(404);
    // A plain name for old programs, and the full one, with accents, in the encoded form browsers read.
    const name = rows[0].resume_name;
    const encoded = encodeURIComponent(name).replace(/['()*]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase());
    res.setHeader('Content-Disposition', `attachment; filename="${name.replace(/[^\w.\- ()]/g, '_')}"; filename*=UTF-8''${encoded}`);
    res.setHeader('Content-Type', rows[0].resume_type);
    res.send(rows[0].resume);
  } catch (err) {
    console.error('GET /api/applications/:id/resume failed:', err.message);
    res.status(500).json({ ok: false });
  }
});

// Read the enquiries. Only works when ADMIN_TOKEN is set in the environment:
//   curl -H "Authorization: Bearer <ADMIN_TOKEN>" https://<backend-domain>/api/enquiries
app.get('/api/enquiries', requireAdmin, async (req, res) => {
  if (!pool || !dbReady) return res.status(503).json({ ok: false });
  try {
    const { rows } = await pool.query('SELECT * FROM enquiries ORDER BY created_at DESC LIMIT 500');
    res.json(rows);
  } catch (err) {
    console.error('GET /api/enquiries failed:', err.message);
    res.status(500).json({ ok: false });
  }
});

// Marks an enquiry or application as new, replied or closed. The inbox page uses this.
const STATUSES = ['new', 'replied', 'closed'];
for (const table of ['enquiries', 'applications']) {
  app.post(`/api/${table}/:id/status`, requireAdmin, async (req, res) => {
    const status = (req.body || {}).status;
    if (!STATUSES.includes(status) || !/^\d{1,9}$/.test(req.params.id)) return res.sendStatus(400);
    if (!pool || !dbReady) return res.status(503).json({ ok: false });
    try {
      const { rowCount } = await pool.query(`UPDATE ${table} SET status = $1 WHERE id = $2`, [status, Number(req.params.id)]);
      if (!rowCount) return res.sendStatus(404);
      res.json({ ok: true });
    } catch (err) {
      console.error(`POST /api/${table}/:id/status failed:`, err.message);
      res.status(500).json({ ok: false });
    }
  });
}

// ---- Inbox page -----------------------------------------------------------
// A private page at /inbox to read enquiries and applications and draft replies. The page itself holds no
// data: it asks for ADMIN_TOKEN and calls the routes above. It never sends anything.
app.use('/inbox', (req, res, next) => {
  res.setHeader('Content-Security-Policy', "default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; form-action 'none'; base-uri 'none'; frame-ancestors 'none'");
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  next();
}, express.static(path.join(__dirname, 'inbox')));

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
