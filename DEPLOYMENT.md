# FedHealthEdge Deployment Guide

Complete deployment and integration instructions for the FedHealthEdge federated learning healthcare system.

## System Architecture

```
┌─────────────────┐
│   Next.js       │
│   Frontend      │ (Port 3000)
│   (React 19)    │
└────────┬────────┘
         │ HTTP/REST
         ▼
┌─────────────────┐         ┌──────────────────┐
│   FastAPI       │────────▶│   PostgreSQL     │
│   Backend       │ (SQL)   │   Database       │
│   (Port 8000)   │         │ (Neon/Local)     │
└────────┬────────┘         └──────────────────┘
         ▲
         │ Metrics
         │ Reporting
┌────────▼────────┐
│   Flower FL     │
│   Server        │
│   (Port 8080)   │
└─────────────────┘
```

## Prerequisites

- Python 3.9+
- Node.js 18+
- PostgreSQL database (Neon recommended for cloud)
- Git

## Quick Start (Local Development)

### 1. Setup Database

```bash
# Create PostgreSQL database
createdb fedhealthedge

# Run migrations
psql fedhealthedge < scripts/init-db.sql
```

### 2. Setup FastAPI Backend

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
uv pip install -e .

# Create .env file
cp .env.example .env
# Edit .env with your DATABASE_URL and SECRET_KEY

# Run server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Server will be available at: http://localhost:8000
API docs at: http://localhost:8000/docs

### 3. Setup Flower FL Server

```bash
cd fl-server

# Create virtual environment
python -m venv venv
source venv/bin/activate

# Install dependencies
uv pip install -e .

# Run simulation
python run_simulation.py
```

### 4. Setup Next.js Frontend

```bash
# Install dependencies
pnpm install

# Create .env.local
cp .env.local.example .env.local
# Edit .env.local with your NEXT_PUBLIC_BACKEND_URL=http://localhost:8000

# Run development server
pnpm dev
```

Frontend will be available at: http://localhost:3000

## Environment Variables

### Backend (.env)
```env
DATABASE_URL=postgresql://user:password@localhost:5432/fedhealthedge
SECRET_KEY=your-super-secret-key-change-in-production
DEBUG=false
HOST=0.0.0.0
PORT=8000
FLOWER_SERVER_URL=http://localhost:8080
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
```

## Testing the Integration

### 1. Test Authentication Flow
```bash
# Register a new user
curl -X POST http://localhost:8000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "username": "testuser",
    "password": "securepass123",
    "full_name": "Test User"
  }'

# Login
curl -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "securepass123"
  }'

# Copy access_token from response and use in subsequent requests
TOKEN="your-token-here"

# Get current user
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:8000/auth/me
```

### 2. Test Health Records API
```bash
# Create health record
curl -X POST http://localhost:8000/health/records \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "age": 45,
    "gender": "M",
    "blood_pressure_systolic": 130,
    "blood_pressure_diastolic": 85,
    "cholesterol": 220,
    "glucose": 110,
    "bmi": 26.5,
    "smoking_status": "no"
  }'

# List health records
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:8000/health/records
```

### 3. Test Federation API
```bash
# List federation rounds
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:8000/federation/rounds

# Get federation stats
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:8000/federation/stats
```

### 4. Test Frontend
1. Open http://localhost:3000
2. Register a new account
3. Login with credentials
4. Navigate through dashboard sections:
   - Overview (dashboard)
   - Health Records
   - Federation
   - Models
   - Settings

## Production Deployment

### Deploy Backend to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --env-file=.env
```

Or use GitHub integration:
1. Push code to GitHub
2. Connect repo to Vercel
3. Set environment variables in Vercel dashboard
4. Auto-deploy on push

### Deploy Frontend to Vercel

```bash
# Frontend is already configured for Vercel
vercel
```

### Deploy Flower Server

Option 1: AWS Lambda (Serverless)
```bash
# Create Lambda function with Python 3.9 runtime
# Deploy fl-server code
# Set environment variables for backend URL
```

Option 2: EC2 or Similar VPS
```bash
# SSH into server
ssh user@server-ip

# Clone repository
git clone https://github.com/your-org/fedhealthedge.git
cd fedhealthedge/fl-server

# Setup
python -m venv venv
source venv/bin/activate
pip install -e .

# Create .env
cp .env.example .env
# Edit .env with backend URL

# Run with supervisor or systemd
# See example: flower-server.service
```

### Database (Neon)

1. Create Neon project at https://console.neon.tech
2. Get connection string
3. Update DATABASE_URL in backend environment
4. Run migrations:
```bash
psql $DATABASE_URL < scripts/init-db.sql
```

## Monitoring

### Backend Logs
```bash
# Development
uvicorn app.main:app --log-level debug

# Production (with Vercel)
# View logs in Vercel dashboard: https://vercel.com/dashboard
```

### Database Health
```bash
# Check database connection
psql $DATABASE_URL -c "SELECT 1;"

# View tables
psql $DATABASE_URL -c "\dt"

# Check row counts
psql $DATABASE_URL -c "SELECT COUNT(*) FROM users;"
```

### Frontend Monitoring
- Vercel Analytics dashboard
- Browser developer console
- Network tab for API calls

## Security Checklist

- [ ] Change SECRET_KEY in production
- [ ] Use HTTPS everywhere
- [ ] Set CORS allowed origins to specific domains
- [ ] Enable database SSL connections
- [ ] Use environment variables for all secrets
- [ ] Implement rate limiting on API endpoints
- [ ] Add request validation on all endpoints
- [ ] Enable CSRF protection on frontend
- [ ] Use secure session cookies (HttpOnly, Secure, SameSite)
- [ ] Implement logging and monitoring

## Troubleshooting

### Backend won't start
```bash
# Check Python version
python --version  # Should be 3.9+

# Check dependencies
pip list | grep -E "fastapi|sqlalchemy|pydantic"

# Check database connection
python -c "import psycopg2; psycopg2.connect('your-database-url')"
```

### Frontend can't connect to backend
```bash
# Check NEXT_PUBLIC_BACKEND_URL
echo $NEXT_PUBLIC_BACKEND_URL

# Test backend availability
curl http://localhost:8000/health

# Check CORS headers in browser console
# Frontend and backend should have matching origins
```

### Database migrations failed
```bash
# Check migration file syntax
psql fedhealthedge < scripts/init-db.sql

# Manual check
psql fedhealthedge -c "SELECT * FROM information_schema.tables WHERE table_schema='public';"
```

### Flower server not communicating
```bash
# Check server is running
ps aux | grep flower

# Check port
lsof -i :8080

# Test connectivity
curl http://localhost:8080/health
```

## Performance Optimization

### Backend
- Use connection pooling (pool_pre_ping=True)
- Cache frequently accessed data
- Add pagination to list endpoints
- Use database indexes on foreign keys

### Frontend
- Enable Vercel Edge Caching
- Use code splitting and lazy loading
- Optimize images with Next.js Image component
- Implement SWR for data fetching and caching

### Database
- Add indexes on commonly filtered columns
- Regular VACUUM and ANALYZE
- Monitor slow queries
- Enable connection pooling with PgBouncer

## Backup & Recovery

### Database Backup
```bash
# Manual backup
pg_dump $DATABASE_URL > backup.sql

# Restore
psql fedhealthedge < backup.sql

# With Neon: Use Neon dashboard for automated backups
```

### Code Backup
```bash
# GitHub is your backup
git push origin main

# Tag releases
git tag -a v1.0.0 -m "Version 1.0.0"
git push origin --tags
```

## Scaling Considerations

### For 1000+ Users
- Add read replicas for database
- Implement caching layer (Redis)
- Use CDN for static assets
- Load balance Flower servers

### For 10000+ Users
- Database sharding by health_record_id or user_id
- Message queue for async tasks (Celery + Redis)
- Microservices for FL server
- Kubernetes for orchestration

## Support & Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Flower Framework](https://flower.ai/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Neon Database](https://neon.tech/)
- [Vercel Deployment](https://vercel.com/docs)
