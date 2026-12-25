# Evolve 360

Evolve 360 is a full-stack fitness and wellness application for tracking training, recovery, nutrition, and daily readiness. It combines a React dashboard with an Express API, MongoDB persistence, rule-based planning, and optional AI-assisted features.

## Project diagrams

The PDF diagrams are stored in [`backend/docs/`](backend/docs/):

- [Flow chart (PDF)](backend/docs/FlowChart.pdf)
- [System architecture (PDF)](backend/docs/SystemArchitecture.pdf)

### Application flow

```mermaid
flowchart TD
    U[User] --> UI[React web application]
    UI --> AUTH{Authenticated?}
    AUTH -->|No| LOGIN[Login or register]
    LOGIN --> API[Express API]
    AUTH -->|Yes| DASH[Dashboard and wellness tools]
    DASH --> API
    API --> DB[(MongoDB)]
    API --> RULES[Readiness, workout, nutrition, and scoring services]
    API --> AI[Google Gemini - AI features]
    API --> EMAIL[SMTP email reminders]
    RULES --> DB
    AI --> DB
    EMAIL --> DB
    DB --> API
    API --> UI
```

### System architecture

```mermaid
flowchart LR
    subgraph Client
        Browser[Browser]
        React[React + Vite UI]
        Axios[Axios API clients]
        Browser --> React --> Axios
    end

    subgraph Server
        Express[Express app and REST routes]
        Controllers[Controllers]
        Services[Domain and AI services]
        Scheduler[Scheduled weekly-plan maintenance]
        Express --> Controllers --> Services
        Scheduler --> Services
    end

    subgraph Integrations
        Mongo[(MongoDB via Mongoose)]
        Gemini[Google Gemini API]
        SMTP[SMTP email provider]
    end

    Axios -->|HTTP / JSON| Express
    Services --> Mongo
    Services -. optional AI .-> Gemini
    Controllers -. reminders .-> SMTP
```

## Features

- Account registration and login with JWT-based authentication.
- A dashboard with daily readiness, activity, and wellness views.
- Baseline profiles and readiness history.
- Weekly workout plans, workout completion, and plan adjustments.
- Adaptive Performance Score (APS) history and wellness analysis.
- Nutrition targets, food logging, and daily nutrition summaries.
- Functional tests, pain analysis, and training analysis.
- Water tracking and email reminder endpoints.
- Optional Gemini-powered weekly plan generation and nutrition assistance.

Feature availability depends on the required database and any optional third-party credentials being configured.

## Technology

- **Frontend:** React, Vite, React Router, Axios, Tailwind CSS, Recharts.
- **Backend:** Node.js, Express, Mongoose, JWT, bcryptjs.
- **Database:** MongoDB.
- **Optional integrations:** Google Gemini API and SMTP email.

## Requirements

- Node.js 20.19+ or 22.12+ and npm.
- A MongoDB database (local or hosted).
- Optional: a Google Gemini API key for AI-powered features.
- Optional: SMTP account credentials for email reminders.

## Local development

### 1. Configure the backend

```powershell
cd backend
npm install
Copy-Item .env.example .env
```

Edit `backend/.env` with your own local configuration. Never commit that file or share its values.

| Variable | Required | Description |
| --- | --- | --- |
| `MONGO_URI` | Yes | MongoDB connection string. |
| `JWT_SECRET` | Yes | Private secret used to sign authentication tokens. Use a long, unique value. |
| `PORT` | No | API port; defaults to `5000`. |
| `GEMINI_API_KEY` | For AI features | Google Gemini API key. |
| `EMAIL_USER` | For email reminders | SMTP account username/address. |
| `EMAIL_PASS` | For email reminders | SMTP account password or app password. |
| `BASE_URL` | For reminder links | Public backend base URL used to build reminder and unsubscribe links (locally `http://localhost:5000`). |

Start the API:

```powershell
npm run dev
```

The API listens on `http://localhost:5000`. Its root health endpoint is `http://localhost:5000/`.

### 2. Start the frontend

In another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). The frontend API clients currently use `http://localhost:5000`; update the base URLs in `frontend/src/api/axios.js` and the allowed origin in `backend/src/app.js` when using a different host or deploying.

## Available scripts

Run each command from its package directory.

| Directory | Command | Purpose |
| --- | --- | --- |
| `backend` | `npm run dev` | Start the API with Nodemon. |
| `backend` | `npm start` | Start the API with Node.js. |
| `frontend` | `npm run dev` | Start the Vite development server. |
| `frontend` | `npm run build` | Create the production frontend build in `frontend/dist`. |
| `frontend` | `npm run preview` | Preview the production build locally. |
| `frontend` | `npm run lint` | Run ESLint on the frontend. |

## Repository layout

```text
.
├── backend/
│   ├── docs/
│   │   ├── FlowChart.pdf
│   │   └── SystemArchitecture.pdf
│   ├── src/
│   │   ├── config/       # Database and integration configuration
│   │   ├── controllers/  # HTTP request handlers
│   │   ├── cron/         # Scheduled jobs
│   │   ├── models/       # Mongoose schemas
│   │   ├── routes/       # Express API routes
│   │   ├── services/     # Planning, scoring, nutrition, and AI logic
│   │   └── utils/        # Shared utilities
│   ├── .env.example      # Safe environment-variable template
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/          # Axios API clients
│   │   ├── components/   # Shared UI components
│   │   ├── context/      # Authentication state
│   │   └── pages/        # Application screens
│   └── package.json
└── README.md
```

## API overview

The API is served by the backend and uses JSON request/response bodies. Main route groups include:

| Prefix | Purpose |
| --- | --- |
| `/api/auth` | Registration and login |
| `/api/profile` | Baseline user profile |
| `/api/readiness` | Daily readiness |
| `/api/workout` | Workout sessions and history |
| `/api/plan` | Weekly plans |
| `/api/aps` | Adaptive Performance Score history |
| `/api/nutrition` and `/api/nutrition-summary` | Nutrition targets and summaries |
| `/api/food` | Food logs |
| `/api/ai-session` | AI-assisted weekly plans |
| `/api/functional-test`, `/api/pain-analysis`, `/api/training-analysis` | Wellness and training analyses |
| `/reminders` and `/water-reminders` | Email and hydration reminders |

Protected API calls require the JWT returned by login in the `Authorization: Bearer <token>` header.

## GitHub and secret-safety checklist

- Keep `.env` files, API keys, database URLs, and email credentials out of commits.
- Install dependencies from the package lockfiles; do not commit `node_modules` or build output.
- Replace every example value in your local environment file with your own credentials.
- Before making this repository public, review its complete Git history for secrets. **`backend/.env` is present in the existing Git history.** Removing it from the latest snapshot does not erase it from older commits. Treat any real credentials that were ever committed there as exposed, rotate them, and remove sensitive data from history before publishing it.
- The application has not been configured here for production hosting; set production API URLs, CORS origins, database access, and secrets before deployment.

## License

No license is currently specified. Add a license before accepting contributions or defining reuse permissions.
