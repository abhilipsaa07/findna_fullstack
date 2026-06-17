# 🧬 FinDNA — AI Financial DNA Engine

> Decode your financial behavior. AI-powered behavioral finance intelligence that reveals hidden patterns in your money decisions.

![FinDNA](https://img.shields.io/badge/FinDNA-v2.4.0-4EF2C2?style=flat-square)
![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?style=flat-square)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?style=flat-square)

---

## Stack

| Layer      | Tech                                      |
|------------|-------------------------------------------|
| Frontend   | Next.js 15, TypeScript, Tailwind, Framer Motion, Recharts |
| Backend    | FastAPI, Python 3.11, SQLAlchemy 2.0 (async) |
| Database   | PostgreSQL 16                             |
| ML Engine  | Scikit-learn, XGBoost, NumPy              |
| Deploy     | Vercel (frontend) + Railway/Render (backend) + Supabase (DB) |

---

## Quick Start

### Option A — Docker (recommended, runs everything)

```bash
# 1. Clone
git clone https://github.com/YOUR_USERNAME/findna.git
cd findna

# 2. Start Postgres + backend + frontend
docker compose up --build

# Open http://localhost:3000
```

### Option B — Manual

**Backend**
```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env          # edit DATABASE_URL
uvicorn main:app --reload     # → http://localhost:8000
# Swagger docs at http://localhost:8000/docs
```

**Frontend**
```bash
cd frontend
npm install
cp .env.example .env.local    # set NEXT_PUBLIC_API_URL=http://localhost:8000
npm run dev                   # → http://localhost:3000
```

---

## Environment Variables

### Backend (`backend/.env`)
```env
DATABASE_URL=postgresql+asyncpg://user:pass@localhost:5432/findna_db
DATABASE_URL_SYNC=postgresql://user:pass@localhost:5432/findna_db
SECRET_KEY=your-secret-key
ENVIRONMENT=development
OPENAI_API_KEY=sk-...          # optional
ALLOWED_ORIGINS=http://localhost:3000
```

### Frontend (`frontend/.env.local`)
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

---

## Deployment

### Frontend → Vercel
```bash
cd frontend
npx vercel --prod
# Set NEXT_PUBLIC_API_URL=https://your-api.railway.app in Vercel dashboard
```

### Backend → Railway
1. Go to railway.app → New Project → Deploy from GitHub
2. Select the `backend/` folder
3. Add environment variables (DATABASE_URL from Railway Postgres plugin)
4. Done — Railway auto-detects the Dockerfile

### Database → Supabase (free tier)
1. Create project at supabase.com
2. Copy the connection string → paste as `DATABASE_URL` in Railway
3. Tables are auto-created on first startup

---

## API Endpoints

| Method | Endpoint               | Description                    |
|--------|------------------------|--------------------------------|
| POST   | `/api/v1/analyze`      | Run full DNA analysis          |
| GET    | `/api/v1/analysis/:id` | Retrieve saved analysis        |
| GET    | `/api/v1/stats`        | Platform-wide score stats      |
| GET    | `/api/v1/health`       | Health check                   |
| GET    | `/docs`                | Swagger UI                     |

---

## Project Structure

```
findna/
├── frontend/                 # Next.js 15 app
│   ├── app/
│   │   ├── page.tsx          # Landing page
│   │   ├── onboarding/       # 5-step onboarding flow
│   │   ├── dashboard/        # DNA dashboard (5 tabs)
│   │   ├── components/
│   │   └── types/
│   └── lib/
│       ├── api.ts            # Backend API client
│       └── dna-engine.ts     # Client-side scoring (fallback)
├── backend/                  # FastAPI
│   ├── main.py
│   └── app/
│       ├── api/routes/
│       ├── ml/scorer.py      # DNA scoring engine
│       ├── models/           # Pydantic schemas + SQLAlchemy ORM
│       ├── services/         # DB operations
│       ├── database.py       # Async SQLAlchemy engine
│       └── config.py         # Settings from env vars
└── docker-compose.yml
```

---

## License

MIT
