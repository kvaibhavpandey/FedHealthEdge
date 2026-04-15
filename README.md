# FedHealthEdge: Federated Learning for Healthcare

A production-ready federated learning platform for privacy-preserving healthcare predictions using the Flower framework, FastAPI, and Next.js.

## 🏥 Overview

FedHealthEdge enables distributed machine learning on sensitive health data while maintaining privacy. Multiple healthcare institutions can collaboratively train a shared model without sharing raw patient data.

### Key Features

- **Privacy-Preserving**: Uses federated averaging (FedAvg) to train models without centralizing sensitive data
- **Non-IID Data**: Handles heterogeneous data distributions across clients
- **Real-time Monitoring**: Dashboard for tracking federation progress and metrics
- **Health Records Management**: Securely store and manage patient health metrics
- **User Authentication**: JWT-based authentication with role management
- **Federated Rounds**: Track model training rounds and client participation
- **Responsive UI**: Modern React 19 frontend with Tailwind CSS

## 🏗️ Architecture

```
┌─────────────────────────────────────┐
│     Next.js Frontend                │
│     (React 19, Tailwind CSS)        │
│     • Dashboard                     │
│     • Health Records                │
│     • Federation Monitoring         │
└──────────────┬──────────────────────┘
               │ HTTP/REST
┌──────────────▼──────────────────────┐
│     FastAPI Backend                 │
│     • Authentication (JWT)          │
│     • Health Records CRUD           │
│     • Federation API                │
│     • Metrics Reporting             │
└──────────────┬──────────────────────┘
               │ SQL
┌──────────────▼──────────────────────┐     ┌─────────────────┐
│     PostgreSQL Database             │────▶│ Flower FL Server│
│     • Users                         │     │ • FedAvg        │
│     • Health Records                │     │ • Clients       │
│     • Federation Rounds             │     │ • Training      │
│     • Model Logs                    │     └─────────────────┘
└─────────────────────────────────────┘
```

## 📁 Project Structure

```
fedhealthedge/
├── app/                          # Next.js frontend
│   ├── contexts/                # React contexts (Auth)
│   ├── components/              # Reusable components
│   ├── dashboard/               # Dashboard pages
│   │   ├── page.tsx            # Overview
│   │   ├── health-records/     # Health records page
│   │   ├── federation/         # Federation monitoring
│   │   ├── models/             # Model information
│   │   └── settings/           # User settings
│   ├── login/                  # Login page
│   ├── register/               # Registration page
│   ├── layout.tsx              # Root layout
│   └── globals.css             # Global styles
│
├── backend/                      # FastAPI backend
│   ├── app/
│   │   ├── main.py            # FastAPI app entry
│   │   ├── config.py          # Configuration
│   │   ├── models.py          # SQLAlchemy models
│   │   ├── schemas.py         # Pydantic schemas
│   │   ├── auth.py            # Authentication
│   │   ├── database.py        # Database connection
│   │   └── routes/            # API routes
│   │       ├── auth.py       # Auth endpoints
│   │       ├── health.py     # Health records
│   │       └── federation.py # Federation API
│   ├── pyproject.toml         # Dependencies
│   └── README.md              # Backend docs
│
├── fl-server/                  # Flower FL Server
│   ├── fl_server/
│   │   ├── data.py           # Data generation
│   │   ├── client.py         # Flower client
│   │   ├── strategy.py       # FedAvg strategy
│   │   └── server.py         # Server setup
│   ├── run_simulation.py      # Simulation runner
│   ├── pyproject.toml         # Dependencies
│   └── README.md              # FL docs
│
├── scripts/                    # Database scripts
│   └── init-db.sql           # Schema initialization
│
├── public/                     # Static assets
├── components/                 # shadcn/ui components
├── package.json               # Frontend dependencies
├── tsconfig.json              # TypeScript config
├── DEPLOYMENT.md              # Deployment guide
├── TESTING.md                 # Testing guide
└── README.md                  # This file
```

## 🚀 Quick Start

### Prerequisites

- **Backend**: Python 3.9+
- **Frontend**: Node.js 18+
- **Database**: PostgreSQL (local or Neon)

### 1. Clone Repository

```bash
git clone https://github.com/your-org/fedhealthedge.git
cd fedhealthedge
```

### 2. Setup Database

```bash
# Create PostgreSQL database
createdb fedhealthedge

# Run migrations
psql fedhealthedge < scripts/init-db.sql
```

### 3. Setup Backend

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -e .

# Create .env
cp .env.example .env
# Edit .env with your database URL and secret key

# Run server
uvicorn app.main:app --reload --port 8000
```

Backend: http://localhost:8000
API Docs: http://localhost:8000/docs

### 4. Setup Frontend

```bash
# Install dependencies
pnpm install

# Create .env.local
cp .env.local.example .env.local
# Edit .env.local with backend URL

# Run development server
pnpm dev
```

Frontend: http://localhost:3000

### 5. Setup Flower Server (Optional)

```bash
cd fl-server

# Create virtual environment
python -m venv venv
source venv/bin/activate

# Install dependencies
pip install -e .

# Run simulation
python run_simulation.py
```

## 📖 Usage

### Register & Login

1. Open http://localhost:3000
2. Click "Sign up" to create account
3. Fill in email, username, and password
4. Login with credentials

### Add Health Records

1. Navigate to "Health Records" in dashboard
2. Click "Add Record"
3. Fill in health metrics (age, BP, cholesterol, etc.)
4. Submit to save record

### Monitor Federation

1. Go to "Federation" page
2. View all training rounds
3. Check your participation history
4. Monitor model accuracy trends

### View Dashboard

- **Overview**: Training rounds, clients, accuracy metrics
- **Charts**: Model accuracy and loss over rounds
- **Activity**: Recent federation events

## 🔐 Security

### Authentication
- JWT-based authentication with 30-minute expiry
- Password hashing with bcrypt
- Secure session cookies

### Data Privacy
- All health data stored in encrypted PostgreSQL
- Row-Level Security (RLS) with Supabase
- Federated learning keeps raw data decentralized

### API Security
- Bearer token authentication on all protected endpoints
- Input validation with Pydantic schemas
- CORS protection (configurable origins)

## 📊 Database Schema

### users
```sql
id | email | username | full_name | hashed_password | is_active | created_at | updated_at
```

### health_records
```sql
id | user_id | age | gender | blood_pressure_systolic | blood_pressure_diastolic |
cholesterol | glucose | bmi | smoking_status | risk_score | created_at | updated_at
```

### federation_rounds
```sql
id | round_number | status | num_clients | accuracy | loss | avg_client_accuracy |
started_at | completed_at | created_at | updated_at
```

### federation_clients
```sql
id | user_id | federation_round_id | client_id | status | num_samples |
local_accuracy | local_loss | created_at | updated_at
```

### model_logs
```sql
id | federation_round_id | log_data | metric_name | metric_value | created_at
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
pytest tests/ --cov=app
```

### Frontend Tests
```bash
pnpm test
```

### Integration Tests
```bash
./test_integration.sh
```

See [TESTING.md](TESTING.md) for detailed testing guide.

## 📚 API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login and get JWT token
- `GET /auth/me` - Get current user
- `POST /auth/logout` - Logout

### Health Records
- `POST /health/records` - Create health record
- `GET /health/records` - List user's records
- `GET /health/records/{id}` - Get specific record
- `PUT /health/records/{id}` - Update record
- `DELETE /health/records/{id}` - Delete record

### Federation
- `POST /federation/rounds` - Create new round
- `GET /federation/rounds` - List all rounds
- `GET /federation/rounds/{id}` - Get round details
- `GET /federation/stats` - Get federation statistics
- `POST /federation/rounds/{id}/update-metrics` - Update metrics
- `GET /federation/my-participation` - Get user participation

## 🌐 Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deploy to Vercel

```bash
# Frontend
vercel deploy

# Backend
cd backend && vercel deploy
```

### Docker Support

```dockerfile
# Backend Dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY backend/requirements.txt .
RUN pip install -r requirements.txt
COPY backend/ .
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

## 📈 Federated Learning Details

### Algorithm: FedAvg (Federated Averaging)

1. **Initialize**: Global model at server
2. **Download**: Clients download global weights
3. **Train Locally**: Each client trains on local data
4. **Upload Gradients**: Clients send weight updates
5. **Aggregate**: Server averages client updates
6. **Repeat**: For specified number of rounds

### Non-IID Data Distribution

- Uses Dirichlet distribution (α=0.5) for realistic heterogeneity
- Each client has different data distribution
- Handles label skew and feature skew

### Model: Logistic Regression

- Simple baseline for health risk prediction
- 8 features (age, BP, cholesterol, etc.)
- Binary classification (risk vs no risk)
- Scalable to more complex models

## 🎯 Key Metrics

- **Accuracy**: Classification accuracy on test data
- **Loss**: Cross-entropy loss during training
- **Communication Rounds**: Number of federated iterations
- **Client Participation**: % of clients per round
- **Data Heterogeneity**: IID vs Non-IID distribution

## 🤝 Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📋 Checklist for Running Locally

- [ ] PostgreSQL installed and running
- [ ] Python 3.9+ installed
- [ ] Node.js 18+ installed
- [ ] Database created and migrated
- [ ] Backend dependencies installed
- [ ] Frontend dependencies installed
- [ ] .env files created with correct URLs
- [ ] Backend running on port 8000
- [ ] Frontend running on port 3000
- [ ] Can register and login
- [ ] Can create health records
- [ ] Can view federation rounds

## 🐛 Troubleshooting

### Backend won't connect to database
```bash
# Check PostgreSQL is running
psql -U postgres -d postgres -c "SELECT 1"

# Verify DATABASE_URL format
# postgresql://user:password@host:port/dbname
```

### Frontend can't reach backend
```bash
# Verify NEXT_PUBLIC_BACKEND_URL in .env.local
# Check backend is running: curl http://localhost:8000/health

# Check CORS headers
# Backend should allow origin http://localhost:3000
```

### Tests failing
```bash
# Reset test database
psql fedhealthedge < scripts/init-db.sql

# Run with verbose output
pytest tests/ -v -s
```

See [TESTING.md](TESTING.md) for more troubleshooting.

## 📖 Documentation

- [DEPLOYMENT.md](DEPLOYMENT.md) - Deployment & production setup
- [TESTING.md](TESTING.md) - Testing & CI/CD
- [backend/README.md](backend/README.md) - Backend details
- [fl-server/README.md](fl-server/README.md) - Flower server details

## 📄 License

This project is open source. See LICENSE file for details.

## 🙋 Support

For issues and questions:
1. Check existing GitHub issues
2. Open a new issue with detailed description
3. Include error logs and system info

## 🔗 Resources

- **Flower Framework**: https://flower.ai/
- **FastAPI**: https://fastapi.tiangolo.com/
- **Next.js**: https://nextjs.org/
- **PostgreSQL**: https://www.postgresql.org/
- **Federated Learning**: https://arxiv.org/abs/1602.05629

## 👨‍💻 Authors

Built with ❤️ for privacy-preserving healthcare AI

---

**FedHealthEdge** - Democratizing collaborative healthcare ML
