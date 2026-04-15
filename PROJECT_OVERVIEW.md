# FedHealthEdge - Project Overview

## What You're Getting

A **production-grade federated learning platform** for healthcare with three integrated services:

```
┌─────────────────────────────────────────────────────────────────┐
│                    FedHealthEdge Platform                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌────────────────────┐  ┌────────────────────┐                │
│  │  Next.js Frontend  │  │  FastAPI Backend   │                │
│  │  (Port 3000)       │  │  (Port 8000)       │                │
│  │                    │  │                    │                │
│  │  • Landing Page    │  │  • JWT Auth        │                │
│  │  • Login/Register  │  │  • Health Records  │                │
│  │  • Dashboard       │  │  • Federation API  │                │
│  │  • Health Records  │  │  • Metrics         │                │
│  │  • Federation UI   │  │  • Error Handling  │                │
│  │  • Settings        │  │                    │                │
│  └────────────────────┘  └────────────────────┘                │
│           ▲                        ▲                            │
│           │ REST/HTTP              │ SQL                        │
│           └────────────┬───────────┘                            │
│                        ▼                                        │
│           ┌────────────────────────┐                           │
│           │  PostgreSQL Database   │                           │
│           │  (Neon or Local)       │                           │
│           │                        │                           │
│           │  • Users               │    ┌──────────────────┐   │
│           │  • Health Records      │───▶│ Flower FL Server │   │
│           │  • Federation Rounds   │    │                  │   │
│           │  • Model Logs          │    │ • FedAvg         │   │
│           └────────────────────────┘    │ • Training       │   │
│                                         │ • Metrics        │   │
│                                         └──────────────────┘   │
│                                                                │
└─────────────────────────────────────────────────────────────────┘
```

---

## Frontend (Next.js 19 + React 19)

### Pages

**Landing Page (`/`)**
- Feature overview
- Call-to-action buttons
- Login/Register links

**Authentication**
- `Login` - Email/password authentication with JWT
- `Register` - Create new account with validation

**Dashboard** (Protected Routes)

1. **Overview** (`/dashboard`)
   - Statistics cards (Total Rounds, Completed, Active Clients, Accuracy)
   - Model Accuracy Chart (Line chart showing accuracy trends)
   - Training Loss Chart (Bar chart showing loss over rounds)
   - Recent Activity Feed

2. **Health Records** (`/dashboard/health-records`)
   - Add new health records
   - View all records in table
   - Filter and search
   - Edit/delete records
   - Risk assessment based on health metrics

3. **Federation** (`/dashboard/federation`)
   - View federation rounds
   - See client participation
   - Monitor aggregation progress
   - View model metrics per round

4. **Models** (`/dashboard/models`)
   - Trained model information
   - Model performance metrics
   - Download model (when available)

5. **Settings** (`/dashboard/settings`)
   - User profile management
   - Change password
   - Preferences

### Design System

- **Color Scheme**: Modern, accessible design tokens
- **Components**: shadcn/ui components (Button, Card, Input, etc.)
- **Layout**: Responsive design (mobile-first)
- **Fonts**: Geist Sans (headings & body)
- **State Management**: React Context (AuthContext)
- **Styling**: Tailwind CSS v4 with design tokens

---

## Backend (FastAPI)

### Features

- **Authentication**
  - JWT token-based auth
  - Password hashing with bcrypt
  - Login/Register endpoints
  - Token refresh mechanism

- **Health Records CRUD**
  - Create, read, update, delete records
  - Filter by date range
  - Calculate health risk scores
  - User-scoped access control

- **Federation Management**
  - Track federation rounds
  - Monitor client participation
  - Aggregate model metrics
  - Log training progress

- **Database**
  - SQLAlchemy ORM
  - PostgreSQL/Neon support
  - Proper relationships and constraints
  - Indexes for performance

### API Routes

```
Authentication
  POST   /auth/register
  POST   /auth/login
  GET    /auth/me

Health Records
  GET    /health-records
  POST   /health-records
  GET    /health-records/{id}
  PUT    /health-records/{id}
  DELETE /health-records/{id}

Federation
  GET    /federation/stats
  GET    /federation/rounds
  GET    /federation/clients
  GET    /federation/models
  POST   /federation/metrics
```

### Security

- HTTPS ready
- CORS configured
- Input validation with Pydantic
- SQL injection prevention (SQLAlchemy)
- Rate limiting ready
- Error handling with proper HTTP status codes

---

## Flower Federated Learning Server

### Features

- **FedAvg Strategy**
  - Federated Averaging algorithm implementation
  - Proper aggregation of client models
  - Weighted averaging based on dataset size

- **Client Simulation**
  - 5-7 concurrent clients
  - Non-IID data distribution (Dirichlet)
  - Local training on simulated data
  - Parameter updates via gRPC

- **Model Training**
  - Logistic Regression for binary classification
  - Cardiovascular risk prediction
  - Configurable training rounds
  - Metrics tracking

- **Data Generation**
  - Realistic synthetic health data
  - Heterogeneous distributions
  - Simulates multiple organizations
  - Age, blood pressure, cholesterol, glucose, BMI

### Data Flow

```
1. Initialize FL Server (gRPC on port 8080)
2. Start 5-7 FL Clients
3. For each round:
   - Server sends current model to clients
   - Clients train locally on their data
   - Clients send updated parameters back
   - Server aggregates using FedAvg
   - Metrics logged to backend API
4. Export final model
```

---

## Database Schema

### Users Table
```sql
id, email, username, password_hash, full_name, is_active, created_at, updated_at
```

### Health Records Table
```sql
id, user_id, age, systolic_bp, diastolic_bp, cholesterol, glucose, bmi, 
risk_score, created_at, updated_at
```

### Federation Rounds Table
```sql
id, round_number, status, total_clients, completed_clients, 
accuracy, loss, created_at, completed_at
```

### Federation Clients Table
```sql
id, round_id, client_name, samples, accuracy, created_at
```

### Model Logs Table
```sql
id, round_id, metric_name, metric_value, created_at
```

---

## Key Technologies

### Frontend
- **Next.js 19** - React framework with App Router
- **React 19** - Latest React with new features
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Utility-first CSS
- **shadcn/ui** - High-quality React components
- **Recharts** - Charts and visualizations
- **Lucide React** - Beautiful icons

### Backend
- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - ORM for database
- **Pydantic** - Data validation
- **Bcrypt** - Password hashing
- **PyJWT** - JWT tokens
- **Uvicorn** - ASGI server

### Federated Learning
- **Flower** - Federated learning framework
- **scikit-learn** - ML algorithms
- **NumPy** - Numerical computing
- **gRPC** - Communication protocol

### Database
- **PostgreSQL** - Production database
- **Neon** - Serverless PostgreSQL (recommended)

---

## How to Use

### 1. **Frontend Only (Demo)**
```bash
npm install && npm run dev
# Visit http://localhost:3000
```

### 2. **Full Stack**
See QUICKSTART.md for detailed setup instructions.

### 3. **Local Development**
```bash
# Terminal 1: Backend
cd backend && uvicorn app.main:app --reload

# Terminal 2: Frontend
npm run dev

# Terminal 3 (Optional): FL Server
cd fl-server && python run_simulation.py
```

### 4. **Production Deployment**
See DEPLOYMENT.md for:
- Vercel (frontend)
- AWS/Railway (backend)
- Neon (database)

---

## File Organization

```
/
├── app/                          # Next.js application
│   ├── (auth pages)             # Login, Register
│   ├── dashboard/               # Protected dashboard
│   ├── components/              # React components
│   ├── contexts/                # React context (Auth)
│   └── layout.tsx              # Root layout
│
├── backend/                      # FastAPI service
│   ├── app/
│   │   ├── main.py             # FastAPI app
│   │   ├── routes/             # API endpoints
│   │   └── models.py           # Database models
│   └── pyproject.toml
│
├── fl-server/                   # Flower FL service
│   ├── fl_server/
│   │   ├── server.py           # FL server
│   │   └── client.py           # FL client
│   └── run_simulation.py
│
├── scripts/
│   └── init-db.sql             # Database schema
│
├── README.md                    # Full documentation
├── QUICKSTART.md               # Quick start guide
├── DEPLOYMENT.md               # Deployment guide
├── TESTING.md                  # Testing guide
└── PROJECT_OVERVIEW.md         # This file
```

---

## Development Workflow

### First Time Setup
1. Clone repository
2. Read QUICKSTART.md
3. Set up database
4. Install Python dependencies
5. Set up environment variables
6. Run `npm install` for frontend
7. Start all services

### Daily Development
1. Make changes to frontend/backend
2. Changes auto-reload (Turbopack, Uvicorn --reload)
3. Test in browser/Swagger UI
4. Commit changes to Git

### Testing
- See TESTING.md for unit tests, integration tests, and load testing
- Run tests before committing
- Use integration tests for API validation

### Deployment
- See DEPLOYMENT.md for step-by-step deployment
- Frontend to Vercel
- Backend to AWS/Railway/Docker
- Database to Neon

---

## Next Steps

1. **Run Frontend** (Demo mode)
   ```bash
   npm install && npm run dev
   ```

2. **Explore Code**
   - Look at `/app/page.tsx` for landing page
   - Look at `/app/dashboard/page.tsx` for main dashboard
   - Look at `/backend/app/main.py` for API structure

3. **Set Up Full Stack** (Optional)
   - Follow QUICKSTART.md
   - Run backend and FL server
   - Integrate with database

4. **Deploy to Production** (When ready)
   - Follow DEPLOYMENT.md
   - Set up CI/CD pipeline
   - Configure monitoring

---

## Support & Documentation

- **README.md** - Full architecture and features
- **QUICKSTART.md** - Setup instructions
- **DEPLOYMENT.md** - Production deployment
- **TESTING.md** - Testing strategies
- **backend/README.md** - Backend specific docs
- **fl-server/README.md** - Federated learning docs

---

**FedHealthEdge is ready to use!** Start with the frontend demo, then expand to the full stack when needed. 🚀
