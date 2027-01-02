# AI Axiss Inc

The AI AXISS company website with its backend API.

| Piece    | What it is | Where the code lives |
| -------- | ---------- | -------------------- |
| Frontend | The company website: React + TypeScript + Tailwind CSS (Vite), 22 pages plus a blog, dark and light themes. Builds to static files that Dockploy serves with nginx. | `frontend/` |
| Backend  | Node.js + Express API on port **3000** | `backend/` |
| Mobile   | The earlier React Native (Expo) welcome app, kept for reference. Not deployed. | `mobile/` |
| Database | PostgreSQL 18, already created in Dockploy as service `ai-axiss-inc-aqjh5g` (database `aiaxiss-db`, user `aiaxiss-user`) | Dockploy (not in this repo) |

See `frontend/README.md` for how the website is organised and the checklist of
placeholders to fill in before launch (contact details, team, case studies, legal text).

The website's contact form posts to the backend (`POST /api/contact`), which stores each
enquiry in PostgreSQL. The backend also still serves the welcome endpoints used by the
`mobile/` app.

## API

| Endpoint | Description |
| -------- | ----------- |
| `GET /health` | `{ status, database }` health check |
| `GET /api/welcome` | Latest welcome message + total check-ins |
| `POST /api/welcome/visit` | Records a check-in, returns the updated message + count |
| `POST /api/contact` | Saves a website enquiry (`name`, `email`, `company`, `need`, `message`) in the `enquiries` table. Also emails it to `hr@aiaxiss.com` once `SMTP_HOST` and the other mail settings in `backend/.env.example` are set on the Backend app |
| `GET /api/enquiries` | Lists enquiries. Needs `ADMIN_TOKEN` set and sent as `Authorization: Bearer <token>` |
| `POST /api/apply` | Saves a job application with its resume (`name`, `email`, `phone`, `linkedin`, `note`, `jobId`, `jobTitle`, `resumeName`, `resume` as base64; PDF, DOC or DOCX up to 5 MB) in the `applications` table. Also emails it with the resume attached to `ENQUIRY_TO` when SMTP is set |
| `GET /inbox/` | Private page to read enquiries and applications, mark them replied or closed, and draft replies. Asks for `ADMIN_TOKEN`. It opens drafts in your email app and never sends anything itself |
| `POST /api/enquiries/:id/status`, `POST /api/applications/:id/status` | Sets `new`, `replied` or `closed`. Needs `ADMIN_TOKEN` |
| `GET /api/applications` | Lists applications (without files). Needs `ADMIN_TOKEN` |
| `GET /api/applications/:id/resume` | Downloads one resume. Needs `ADMIN_TOKEN` |

## Run locally (full stack)

```bash
docker compose up --build
# Frontend (web):  http://localhost:8081
# Backend:         http://localhost:3000/health
# Database:        localhost:5433 (aiaxiss-db / aiaxiss-user, local-only password)
```

Website only, with hot reload:

```bash
cd frontend
npm install
npm run dev      # http://localhost:5173
```

Backend tests for the inbox sign-in (no database needed):

```bash
cd backend
npm install
npm test
```

## Deploy in Dockploy

The Dockploy project **AI Axiss Inc** already has three services: the PostgreSQL
database (running), a **Frontend** app and a **Backend** app. Point both apps at this
repo (`kktejas07/aiaxiss`, branch `main`) as follows:

### Backend app

- Source: GitHub — `kktejas07/aiaxiss`, branch `main`
- Build Type: **Dockerfile**
- Docker Context Path: `backend`
- Dockerfile Path: `Dockerfile`
- Environment:
  ```
  DATABASE_URL=postgresql://aiaxiss-user:<db-password>@ai-axiss-inc-aqjh5g:5432/aiaxiss-db
  PORT=3000
  ```
  `<db-password>` is the password Dockploy generated for the database service
  (see that service's Environment tab in Dockploy). The hostname
  `ai-axiss-inc-aqjh5g` is the database service name on Dockploy's internal network.
  **Never commit the real password to this repo.**
- Domain: add **api.aiaxiss.com** with path `/`, container port **3000**, HTTPS on
  with Let's Encrypt. Add DNS `A` records for both `aiaxiss.com` (frontend) and
  `api.aiaxiss.com` (backend) pointing to this Dockploy server — HTTPS certificates
  cannot be issued until they do.

### Frontend app

- Source: GitHub — `kktejas07/aiaxiss`, branch `main`
- Build Type: **Dockerfile**
- Docker Context Path: `frontend`
- Dockerfile Path: `Dockerfile`
- Build Args: none needed. The contact form posts to `https://api.aiaxiss.com` by default;
  set `VITE_API_URL` only if the backend lives elsewhere. `EXPO_PUBLIC_API_URL` is ignored.
- Domain: add one for the frontend, container port **80**.

### Deploy order

1. Database — already running, nothing to do.
2. Backend — Deploy, then check `<backend-domain>/health` shows `"database": "connected"`.
3. Frontend — Deploy, then open `<frontend-domain>`.

## Notes

- No secrets are stored in this repo (`.env` files are git-ignored; see the
  `.env.example` files for the shape of each config).
- `docker-compose.yml` at the root is for **local development only** and mirrors the
  Dockploy services; Dockploy itself uses the individual Frontend/Backend apps above
  plus the existing database service.
