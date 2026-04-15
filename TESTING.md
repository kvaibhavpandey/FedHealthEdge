# FedHealthEdge Integration Testing Guide

Comprehensive testing guide for the FedHealthEdge system.

## Test Setup

### Prerequisites
```bash
# Install testing tools
pip install pytest pytest-asyncio pytest-cov httpx

# Frontend testing
pnpm install --save-dev @testing-library/react @testing-library/jest-dom vitest
```

## Backend Testing

### 1. Unit Tests for Authentication

Create file: `backend/tests/test_auth.py`

```python
import pytest
from fastapi.testclient import TestClient
from app.main import app
from app.database import get_db, SessionLocal

client = TestClient(app)

def test_register_user():
    """Test user registration."""
    response = client.post(
        "/auth/register",
        json={
            "email": "newuser@example.com",
            "username": "newuser",
            "password": "securepass123",
            "full_name": "New User"
        }
    )
    assert response.status_code == 200
    assert response.json()["email"] == "newuser@example.com"

def test_login_success():
    """Test successful login."""
    # First register
    client.post(
        "/auth/register",
        json={
            "email": "testuser@example.com",
            "username": "testuser",
            "password": "testpass123"
        }
    )
    
    # Then login
    response = client.post(
        "/auth/login",
        json={
            "email": "testuser@example.com",
            "password": "testpass123"
        }
    )
    assert response.status_code == 200
    assert "access_token" in response.json()

def test_login_invalid_password():
    """Test login with wrong password."""
    response = client.post(
        "/auth/login",
        json={
            "email": "nonexistent@example.com",
            "password": "wrongpass"
        }
    )
    assert response.status_code == 401
```

### 2. Health Records API Tests

Create file: `backend/tests/test_health.py`

```python
import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

@pytest.fixture
def auth_headers():
    """Get authentication headers."""
    # Register and login
    client.post(
        "/auth/register",
        json={
            "email": "health@example.com",
            "username": "healthuser",
            "password": "testpass123"
        }
    )
    
    response = client.post(
        "/auth/login",
        json={
            "email": "health@example.com",
            "password": "testpass123"
        }
    )
    token = response.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}

def test_create_health_record(auth_headers):
    """Test creating a health record."""
    response = client.post(
        "/health/records",
        headers=auth_headers,
        json={
            "age": 45,
            "gender": "M",
            "blood_pressure_systolic": 130,
            "blood_pressure_diastolic": 85,
            "cholesterol": 220,
            "glucose": 110,
            "bmi": 26.5,
            "smoking_status": "no"
        }
    )
    assert response.status_code == 200
    assert response.json()["age"] == 45

def test_list_health_records(auth_headers):
    """Test listing health records."""
    response = client.get(
        "/health/records",
        headers=auth_headers
    )
    assert response.status_code == 200
    assert isinstance(response.json(), list)

def test_get_specific_record(auth_headers):
    """Test getting a specific health record."""
    # Create a record first
    create_response = client.post(
        "/health/records",
        headers=auth_headers,
        json={
            "age": 50,
            "gender": "F",
            "blood_pressure_systolic": 120,
            "blood_pressure_diastolic": 80,
            "cholesterol": 200,
            "glucose": 100,
            "bmi": 24.0,
            "smoking_status": "no"
        }
    )
    record_id = create_response.json()["id"]
    
    # Get the record
    response = client.get(
        f"/health/records/{record_id}",
        headers=auth_headers
    )
    assert response.status_code == 200
    assert response.json()["id"] == record_id
```

### 3. Federation API Tests

Create file: `backend/tests/test_federation.py`

```python
import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

@pytest.fixture
def auth_headers():
    """Get authentication headers."""
    client.post(
        "/auth/register",
        json={
            "email": "fed@example.com",
            "username": "feduser",
            "password": "testpass123"
        }
    )
    
    response = client.post(
        "/auth/login",
        json={
            "email": "fed@example.com",
            "password": "testpass123"
        }
    )
    token = response.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}

def test_list_federation_rounds(auth_headers):
    """Test listing federation rounds."""
    response = client.get(
        "/federation/rounds",
        headers=auth_headers
    )
    assert response.status_code == 200
    assert isinstance(response.json(), list)

def test_get_federation_stats(auth_headers):
    """Test getting federation statistics."""
    response = client.get(
        "/federation/stats",
        headers=auth_headers
    )
    assert response.status_code == 200
    data = response.json()
    assert "total_rounds" in data
    assert "completed_rounds" in data
    assert "total_clients" in data
```

### Run Backend Tests

```bash
cd backend

# Run all tests
pytest tests/

# With coverage
pytest tests/ --cov=app --cov-report=html

# Specific test file
pytest tests/test_auth.py -v

# With markers
pytest -m integration
```

## Frontend Testing

### 1. Authentication Component Tests

Create file: `__tests__/auth.test.tsx`

```typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import LoginPage from '@/app/login/page'
import { AuthProvider } from '@/app/contexts/AuthContext'

describe('Login Page', () => {
  it('renders login form', () => {
    render(
      <AuthProvider>
        <LoginPage />
      </AuthProvider>
    )
    
    expect(screen.getByText('FedHealthEdge')).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/password/i)).toBeInTheDocument()
  })

  it('shows sign up link', () => {
    render(
      <AuthProvider>
        <LoginPage />
      </AuthProvider>
    )
    
    const signUpLink = screen.getByText(/sign up/i)
    expect(signUpLink).toBeInTheDocument()
  })

  it('validates required fields', () => {
    render(
      <AuthProvider>
        <LoginPage />
      </AuthProvider>
    )
    
    const submitButton = screen.getByText('Login')
    fireEvent.click(submitButton)
    
    // Validation should prevent submission
    expect(screen.getByPlaceholderText(/email/i)).toBeRequired()
  })
})
```

### 2. Integration Tests

Create file: `__tests__/integration.test.tsx`

```typescript
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import DashboardPage from '@/app/dashboard/page'
import { AuthProvider } from '@/app/contexts/AuthContext'

describe('Dashboard Integration', () => {
  it('displays user dashboard when authenticated', async () => {
    // Mock API responses
    global.fetch = jest.fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ access_token: 'test-token' })
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          id: 1,
          email: 'test@example.com',
          username: 'testuser'
        })
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          total_rounds: 5,
          completed_rounds: 3,
          total_clients: 6,
          latest_accuracy: 0.83
        })
      })

    render(
      <AuthProvider>
        <DashboardPage />
      </AuthProvider>
    )

    // Wait for dashboard to load
    await waitFor(() => {
      expect(screen.getByText('Dashboard')).toBeInTheDocument()
    })

    // Check stats are displayed
    expect(screen.getByText('5')).toBeInTheDocument()  // total_rounds
    expect(screen.getByText('6')).toBeInTheDocument()  // total_clients
  })
})
```

### Run Frontend Tests

```bash
# Run tests
pnpm test

# Watch mode
pnpm test --watch

# Coverage
pnpm test --coverage
```

## Integration Tests (End-to-End)

### Test Flow

1. **Register new user**
   - POST /auth/register
   - Verify user created

2. **Login**
   - POST /auth/login
   - Verify token received

3. **Create health record**
   - POST /health/records
   - Verify record created

4. **List health records**
   - GET /health/records
   - Verify records returned

5. **Check federation stats**
   - GET /federation/stats
   - Verify stats correct

6. **Frontend login**
   - Navigate to login page
   - Enter credentials
   - Verify redirect to dashboard

7. **Frontend dashboard**
   - Verify stats displayed
   - Verify charts render

### Full Test Script

Create file: `test_integration.sh`

```bash
#!/bin/bash

set -e

echo "[v0] Starting FedHealthEdge Integration Tests"

# Configuration
BACKEND_URL="http://localhost:8000"
FRONTEND_URL="http://localhost:3000"
TEST_EMAIL="testuser$(date +%s)@example.com"
TEST_PASSWORD="TestPass123!"

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

log_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

log_error() {
    echo -e "${RED}✗ $1${NC}"
}

log_info() {
    echo -e "${YELLOW}→ $1${NC}"
}

# Test 1: Register User
log_info "Test 1: Registering new user"
REGISTER_RESPONSE=$(curl -s -X POST "$BACKEND_URL/auth/register" \
  -H "Content-Type: application/json" \
  -d "{
    \"email\": \"$TEST_EMAIL\",
    \"username\": \"testuser\",
    \"password\": \"$TEST_PASSWORD\"
  }")

if echo "$REGISTER_RESPONSE" | grep -q "\"id\""; then
    log_success "User registered successfully"
else
    log_error "User registration failed"
    exit 1
fi

# Test 2: Login
log_info "Test 2: Logging in user"
LOGIN_RESPONSE=$(curl -s -X POST "$BACKEND_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d "{
    \"email\": \"$TEST_EMAIL\",
    \"password\": \"$TEST_PASSWORD\"
  }")

TOKEN=$(echo "$LOGIN_RESPONSE" | grep -o '"access_token":"[^"]*"' | cut -d'"' -f4)

if [ -z "$TOKEN" ]; then
    log_error "Login failed"
    exit 1
fi

log_success "User logged in, token: ${TOKEN:0:20}..."

# Test 3: Get current user
log_info "Test 3: Fetching current user"
USER_RESPONSE=$(curl -s -H "Authorization: Bearer $TOKEN" \
  "$BACKEND_URL/auth/me")

if echo "$USER_RESPONSE" | grep -q "$TEST_EMAIL"; then
    log_success "Current user fetched successfully"
else
    log_error "Failed to fetch current user"
    exit 1
fi

# Test 4: Create health record
log_info "Test 4: Creating health record"
HEALTH_RESPONSE=$(curl -s -X POST "$BACKEND_URL/health/records" \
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
  }')

RECORD_ID=$(echo "$HEALTH_RESPONSE" | grep -o '"id":[0-9]*' | head -1 | cut -d':' -f2)

if [ -z "$RECORD_ID" ]; then
    log_error "Health record creation failed"
    exit 1
fi

log_success "Health record created, ID: $RECORD_ID"

# Test 5: List health records
log_info "Test 5: Listing health records"
RECORDS_RESPONSE=$(curl -s -H "Authorization: Bearer $TOKEN" \
  "$BACKEND_URL/health/records")

if echo "$RECORDS_RESPONSE" | grep -q "$RECORD_ID"; then
    log_success "Health records listed successfully"
else
    log_error "Failed to list health records"
    exit 1
fi

# Test 6: Get federation stats
log_info "Test 6: Fetching federation stats"
STATS_RESPONSE=$(curl -s -H "Authorization: Bearer $TOKEN" \
  "$BACKEND_URL/federation/stats")

if echo "$STATS_RESPONSE" | grep -q "total_rounds"; then
    log_success "Federation stats fetched successfully"
else
    log_error "Failed to fetch federation stats"
    exit 1
fi

# Test 7: Backend health check
log_info "Test 7: Checking backend health"
HEALTH_RESPONSE=$(curl -s "$BACKEND_URL/health")

if echo "$HEALTH_RESPONSE" | grep -q "healthy"; then
    log_success "Backend is healthy"
else
    log_error "Backend health check failed"
    exit 1
fi

echo ""
log_success "All integration tests passed!"
echo ""
```

### Run Integration Tests

```bash
chmod +x test_integration.sh
./test_integration.sh
```

## Continuous Integration

### GitHub Actions Workflow

Create file: `.github/workflows/test.yml`

```yaml
name: Tests

on: [push, pull_request]

jobs:
  backend-tests:
    runs-on: ubuntu-latest
    
    services:
      postgres:
        image: postgres:15
        env:
          POSTGRES_DB: fedhealthedge
          POSTGRES_PASSWORD: postgres
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
        ports:
          - 5432:5432
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Set up Python
        uses: actions/setup-python@v4
        with:
          python-version: '3.11'
      
      - name: Install dependencies
        run: |
          cd backend
          pip install -e .
          pip install pytest pytest-asyncio pytest-cov
      
      - name: Run tests
        env:
          DATABASE_URL: postgresql://postgres:postgres@localhost:5432/fedhealthedge
        run: |
          cd backend
          pytest --cov=app --cov-report=xml

  frontend-tests:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: pnpm install
      
      - name: Run tests
        run: pnpm test
      
      - name: Build
        run: pnpm build
```

## Performance Testing

### Load Testing with Locust

Create file: `load_test.py`

```python
from locust import HttpUser, task, between

class APIUser(HttpUser):
    wait_time = between(1, 3)

    def on_start(self):
        """Login before starting tasks."""
        response = self.client.post("/auth/login", json={
            "email": "test@example.com",
            "password": "password123"
        })
        self.token = response.json()["access_token"]
        self.headers = {"Authorization": f"Bearer {self.token}"}

    @task(1)
    def get_stats(self):
        self.client.get("/federation/stats", headers=self.headers)

    @task(2)
    def list_records(self):
        self.client.get("/health/records", headers=self.headers)

    @task(1)
    def list_rounds(self):
        self.client.get("/federation/rounds", headers=self.headers)
```

Run load test:
```bash
locust -f load_test.py --host=http://localhost:8000 -u 100 -r 10
```

## Test Coverage Goals

- **Backend**: 80%+ coverage
- **Frontend**: 70%+ coverage
- **Integration**: All critical flows tested
- **Performance**: <200ms for API endpoints

## Debugging Tests

### Backend
```bash
# Verbose output
pytest tests/ -v -s

# Stop on first failure
pytest tests/ -x

# Show local variables on failure
pytest tests/ -l
```

### Frontend
```bash
# Debug mode
pnpm test -- --watch --debug

# Specific test file
pnpm test health-records.test.tsx
```
