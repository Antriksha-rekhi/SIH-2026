# SIH 2026 — SETU AI Internship Portal — Backend

Express + Supabase REST API layer. Sits between the existing frontend and the
existing Supabase database (schema unchanged — see `supabase/migrations/` in
the database repo for the source of truth).

## 1. Requirements

- Node.js 18+
- An existing Supabase project (URL + service role key)
- npm

## 2. Installation

```powershell
cd SIH-2026\backend
npm install
```

## 3. Environment variables

Copy `.env.example` to `.env` and fill in real values:

```
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_KEY=your-service-role-key-here
PORT=5000
```

**Use the service role key, not the anon key.** This backend runs entirely
server-side and is the only place the service role key should ever appear.
Never send it to the frontend.

## 4. Start the development server

```powershell
npm run dev
```

## 5. Start in production

```powershell
npm start
```

## 6. API endpoints

Base URL: `http://localhost:5000/api`

All responses use:

```json
{ "success": true, "data": {...} }
```

or

```json
{ "success": false, "message": "..." }
```

### Health
| Method | Path | Description |
|---|---|---|
| GET | `/health` | Server status check |

### Auth (Supabase Auth)
| Method | Path | Auth | Body |
|---|---|---|---|
| POST | `/auth/register` | – | `{ email, password }` |
| POST | `/auth/login` | – | `{ email, password }` |
| POST | `/auth/logout` | Bearer token | – |
| GET | `/auth/me` | Bearer token | – |

### Students
| Method | Path | Body |
|---|---|---|
| POST | `/students` | `{ name, email?, education?, linkedin_raw_text?, github_url?, user_id? }` |
| GET | `/students/:id` | – |
| PUT | `/students/:id` | any of `name, email, education, linkedin_raw_text, github_url` |
| GET | `/students/:id/skills` | – |
| POST | `/students/:id/skills` | `{ skill_id }` |
| DELETE | `/students/:id/skills/:skillId` | – |
| GET | `/students/:id/projects` | – |
| POST | `/students/:id/projects` | `{ name, description?, tech_stack?, url? }` |
| PUT | `/students/:id/projects/:projectId` | any of `name, description, tech_stack, url` |

### Internships
| Method | Path | Query |
|---|---|---|
| GET | `/internships` | `?search=&location=&skill=` |
| GET | `/internships/:id` | – (includes `skills[]`) |

### Applications
| Method | Path | Body |
|---|---|---|
| POST | `/applications` | `{ student_id, internship_id }` |
| GET | `/applications/student/:studentId` | – |
| GET | `/applications/:id` | – |
| PUT | `/applications/:id/status` | `{ status }` — one of `applied, under_review, shortlisted, rejected, accepted` |

### Recommendations
| Method | Path | Notes |
|---|---|---|
| GET | `/recommendations/:studentId?threshold=0.5` | Calls `match_internships` RPC. Requires `students.embedding` to already be populated. |
| GET | `/recommendations/:studentId/missing-skills/:internshipId` | Calls `get_missing_skills` RPC. |

### Skills
| Method | Path |
|---|---|
| GET | `/skills` |

### Learning Resources
| Method | Path | Query |
|---|---|---|
| GET | `/learning-resources` | `?skill_id=` or `?skill=` |
| GET | `/learning-resources/skill/:skillId` | – |

### Feedback
| Method | Path | Body |
|---|---|---|
| POST | `/feedback` | `{ application_id, rating (1-5), comments? }` |
| GET | `/feedback/application/:applicationId` | – |

## 7. Example request/response

Request:
```
POST /api/students
Content-Type: application/json

{ "name": "Antriksha", "education": "B.Tech CSE", "linkedin_raw_text": "..." }
```

Response:
```json
{
  "success": true,
  "data": {
    "id": "1b2e3c4d-...",
    "name": "Antriksha",
    "education": "B.Tech CSE",
    "email": null,
    "linkedin_raw_text": "...",
    "github_url": null,
    "created_at": "2026-08-23T10:00:00Z"
  }
}
```

## 8. How the backend connects to Supabase

`config/supabase.js` creates a single Supabase client using the **service role
key** from `.env`. Every controller imports this client and talks to Postgres
through it (table queries + the two RPC functions `match_internships` and
`get_missing_skills`). No SQL migrations are created or modified by this
backend — it only reads/writes through the existing schema.

## 9. How the frontend connects to the backend

The frontend calls `http://localhost:5000/api/...` with `fetch`/`axios`
instead of calling `supabase.from(...)` directly. See **PART 7** of the setup
notes for the exact `index.html` changes required. CORS is enabled for all
origins by default (`app.use(cors())`) — tighten this to your frontend's
origin before deploying.

## Known assumptions (see PART 1 for full analysis)

- `applications.status` has no CHECK constraint in the DB. The allowed values
  (`applied, under_review, shortlisted, rejected, accepted`) are enforced only
  in `applicationController.js`, not the database.
- `/api/recommendations/:studentId` assumes `students.embedding` has already
  been populated by the separate AI/embedding service. If it's `null`, the
  endpoint returns a 400 explaining why, rather than guessing.
- No Row Level Security policies exist in the migrations, so the service role
  key gives this backend full read/write access to every table — the API
  layer itself is the only authorization boundary right now.
