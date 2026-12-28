# AI Axiss Inc

The AI AXISS company website with its backend API.

| Piece    | What it is | Where the code lives |
| -------- | ---------- | -------------------- |
| Frontend | The company website: React + TypeScript + Tailwind CSS (Vite), 24 pages, dark and light themes. Builds to static files that Dockploy serves with nginx. | `frontend/` |
| Backend  | Node.js + Express API on port **3000** | `backend/` |
| Mobile   | The earlier React Native (Expo) welcome app, kept for reference. Not deployed. | `mobile/` |
| Database | PostgreSQL 18, already created in Dockploy as service `ai-axiss-inc-aqjh5g` (database `aiaxiss-db`, user `aiaxiss-user`) | Dockploy (not in this repo) |

See `frontend/README.md` for how the website is organised and the checklist of
placeholders to fill in before launch (contact details, team, case studies, legal text).

The backend still serves the welcome message and check-in endpoints used by the
`mobile/` app. The website does not call the backend yet; its contact form opens the
visitor's email app until `formEndpoint` is set in `frontend/src/site.ts`.

## API

| Endpoint | Description |
| -------- | ----------- |
| `GET /health` | `{ status, database }` health check |
| `GET /api/welcome` | Latest welcome message + total check-ins |
| `POST /api/welcome/visit` | Records a check-in, returns the updated message + count |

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
- Build Args: none needed. If `EXPO_PUBLIC_API_URL` is still set from the welcome app,
  remove it (it is ignored).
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
