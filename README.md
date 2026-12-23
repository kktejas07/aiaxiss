# AI Axiss Inc — Welcome App

A simple full-stack welcome page:

| Piece    | What it is | Where the code lives |
| -------- | ---------- | -------------------- |
| Frontend | React Native app (Expo). Runs on iOS/Android via Expo Go, and also builds to a web version that Dockploy serves. | `frontend/` |
| Backend  | Node.js + Express API on port **3000** | `backend/` |
| Database | PostgreSQL 18, already created in Dockploy as service `ai-axiss-inc-aqjh5g` (database `aiaxiss-db`, user `aiaxiss-user`) | Dockploy (not in this repo) |

The welcome page shows a message served by the backend from PostgreSQL, and the
**Say hello / Check in** button records a visit in the `visits` table. If the API or
database is unreachable, the app/backend fall back to a default welcome message instead
of showing an error.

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

React Native on a phone (Expo Go, same Wi-Fi as your computer):

```bash
cd frontend
npm install
EXPO_PUBLIC_API_URL=http://<your-computer-LAN-IP>:3000 npx expo start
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
- Build Arg: `EXPO_PUBLIC_API_URL=https://api.aiaxiss.com`
  (the value is baked in at build time; it must match the backend domain above)
- Domain: add one for the frontend, container port **80**.

### Deploy order

1. Database — already running, nothing to do.
2. Backend — Deploy, then check `<backend-domain>/health` shows `"database": "connected"`.
3. Frontend — Deploy with the build arg above, open `<frontend-domain>`.

## Notes

- No secrets are stored in this repo (`.env` files are git-ignored; see the
  `.env.example` files for the shape of each config).
- `docker-compose.yml` at the root is for **local development only** and mirrors the
  Dockploy services; Dockploy itself uses the individual Frontend/Backend apps above
  plus the existing database service.
