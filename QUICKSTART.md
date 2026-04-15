# FedHealthEdge Quick Start Guide

## Frontend Only (Demo Mode)

To run the **Next.js frontend only** with demo authentication and sample data:

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Then open http://localhost:3000 in your browser.

### Demo Credentials
The frontend is fully functional and demonstrates:
- Landing page with feature overview
- Login/Register pages with form validation
- Protected dashboard with authenticated routes
- Health records management
- Federation monitoring
- Settings page

Since this is frontend-only, login attempts will fail (no backend), but you can see the complete UI and design system.

---

## Full Stack Setup (With Backend)

### Prerequisites
- Node.js 18+ 
- Python 3.9+
- PostgreSQL (or use Neon for serverless PostgreSQL)
- pip (Python package manager)

### Step 1: Setup PostgreSQL Database

**Option A: Using Neon (Recommended)**
1. Create account at https://neon.tech
2. Create a new project and database
3. Get your connection string (looks like: `postgresql://user:password@host/dbname`)

**Option B: Local PostgreSQL**
```bash
# Create database
createdb fedhealthedge

# Get connection string
postgresql://localhost:5432/fedhealthedge
```

### Step 2: Setup Environment Variables

**Frontend (.env.local)**
```bash
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
```

**Backend (/backend/.env)**
```bash
DATABASE_URL=postgresql://user:password@host/dbname
SECRET_KEY=your-secret-key-change-this
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

**FL Server (/fl-server/.env)**
```bash
BACKEND_URL=http://localhost:8000
DATABASE_URL=postgresql://user:password@host/dbname
NUM_CLIENTS=5
ROUNDS=10
```

### Step 3: Initialize Database Schema

```bash
# Execute the SQL migration (if using local PostgreSQL or Neon CLI)
psql $DATABASE_URL < scripts/init-db.sql
```

Or if using Neon:
```bash
# Use Neon SQL Editor in web console to run scripts/init-db.sql
```

### Step 4: Start Backend Services

**Terminal 1 - FastAPI Backend**
```bash
cd backend

# Create virtual environment (first time only)
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt  # or use: uv add [packages]

# Run server
python -m uvicorn app.main:app --reload --port 8000
```

Backend will be available at: http://localhost:8000
API docs: http://localhost:8000/docs

**Terminal 2 - Flower FL Server** (Optional - for federated learning)
```bash
cd fl-server

# Create virtual environment (first time only)
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run simulation
python run_simulation.py
```

### Step 5: Start Frontend

**Terminal 3 - Next.js Frontend**
```bash
# Return to project root
cd ..

# Install dependencies (if not done)
npm install

# Run development server
npm run dev
```

Frontend will be available at: http://localhost:3000

### Step 6: Test the System

1. **Open http://localhost:3000**
2. **Register** a new account
3. **Login** with your credentials
4. **Explore** the dashboard:
   - Add health records
   - Monitor federation rounds
   - View model performance charts
   - Check settings

---

## API Endpoints (Backend)

### Authentication
- `POST /auth/register` - Create new account
- `POST /auth/login` - Login and get JWT token
- `GET /auth/me` - Get current user info

### Health Records
- `GET /health-records` - List all user's records
- `POST /health-records` - Create new record
- `GET /health-records/{id}` - Get specific record
- `PUT /health-records/{id}` - Update record
- `DELETE /health-records/{id}` - Delete record

### Federation
- `GET /federation/stats` - Get federation statistics
- `GET /federation/rounds` - List all rounds
- `GET /federation/clients` - List all clients
- `GET /federation/models` - List trained models

---

## Project Structure

```
fedhealthedge/
├── app/                           # Next.js app
│   ├── page.tsx                  # Landing page
│   ├── login/                    # Login page
│   ├── register/                 # Register page
│   ├── dashboard/                # Protected dashboard
│   │   ├── page.tsx             # Overview
│   │   ├── health-records/      # Health records management
│   │   ├── federation/          # Federation monitoring
│   │   ├── models/              # Model information
│   │   └── settings/            # User settings
│   ├── components/               # Reusable components
│   └── contexts/                 # React context (auth)
│
├── backend/                       # FastAPI REST API
│   ├── app/
│   │   ├── main.py              # FastAPI app
│   │   ├── models.py            # SQLAlchemy models
│   │   ├── schemas.py           # Pydantic schemas
│   │   ├── auth.py              # Authentication logic
│   │   ├── database.py          # Database connection
│   │   └── routes/              # API routes
│   ├── pyproject.toml           # Python dependencies
│   └── README.md                # Backend docs
│
├── fl-server/                    # Flower Federated Learning
│   ├── fl_server/
│   │   ├── server.py            # FL server
│   │   ├── client.py            # FL client
│   │   ├── strategy.py          # FedAvg strategy
│   │   └── data.py              # Data generation
│   ├── run_simulation.py         # Run FL simulation
│   ├── pyproject.toml           # Python dependencies
│   └── README.md                # FL docs
│
├── scripts/
│   └── init-db.sql              # Database schema
│
└── README.md                     # Project documentation
```

---

## Troubleshooting

### Backend Connection Error
- Check that FastAPI is running on port 8000
- Check `NEXT_PUBLIC_BACKEND_URL` in `.env.local`
- Check browser console for CORS errors

### Database Connection Error
- Verify DATABASE_URL is correct
- Ensure PostgreSQL is running
- Check database exists and is accessible

### FL Server Issues
- Verify backend is running (needed for metrics logging)
- Check that NUM_CLIENTS doesn't exceed available cores
- Review logs for specific errors

### Port Already in Use
```bash
# Find process using port
lsof -i :3000      # Frontend
lsof -i :8000      # Backend

# Kill process
kill -9 <PID>
```

---

## Next Steps

1. **Read Full Documentation** - See README.md for architecture details
2. **Review API Docs** - http://localhost:8000/docs (Swagger UI)
3. **Explore Code** - Start with `app/page.tsx` for frontend structure
4. **Configure Settings** - Customize in backend/app/config.py
5. **Deploy** - See DEPLOYMENT.md for production setup

---

## Support

For issues or questions:
1. Check the error message in console/terminal logs
2. Review relevant README in backend/ or fl-server/
3. Check TESTING.md for integration test examples
4. Review DEPLOYMENT.md for production guidance

Good luck! 🚀
