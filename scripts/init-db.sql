-- FedHealthEdge Database Schema
-- PostgreSQL initialization script

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    hashed_password VARCHAR(255) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create health_records table
CREATE TABLE IF NOT EXISTS health_records (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    age INTEGER NOT NULL,
    bmi FLOAT NOT NULL,
    glucose_level INTEGER NOT NULL,
    blood_pressure VARCHAR(10) NOT NULL,
    cholesterol INTEGER NOT NULL,
    heart_rate INTEGER NOT NULL,
    risk_score INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create federation_rounds table
CREATE TABLE IF NOT EXISTS federation_rounds (
    id SERIAL PRIMARY KEY,
    round_number INTEGER NOT NULL UNIQUE,
    status VARCHAR(50) DEFAULT 'pending',
    global_model_version INTEGER,
    metrics JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP
);

-- Create federation_clients table
CREATE TABLE IF NOT EXISTS federation_clients (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    status VARCHAR(50) DEFAULT 'active',
    health_records_count INTEGER DEFAULT 0,
    last_update TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create model_logs table
CREATE TABLE IF NOT EXISTS model_logs (
    id SERIAL PRIMARY KEY,
    round_id INTEGER NOT NULL REFERENCES federation_rounds(id) ON DELETE CASCADE,
    client_id INTEGER NOT NULL REFERENCES federation_clients(id) ON DELETE CASCADE,
    loss FLOAT NOT NULL,
    accuracy FLOAT NOT NULL,
    num_examples INTEGER NOT NULL,
    weights_hash VARCHAR(255),
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for common queries
CREATE INDEX IF NOT EXISTS idx_health_records_user_id ON health_records(user_id);
CREATE INDEX IF NOT EXISTS idx_health_records_created_at ON health_records(created_at);
CREATE INDEX IF NOT EXISTS idx_model_logs_round_id ON model_logs(round_id);
CREATE INDEX IF NOT EXISTS idx_model_logs_client_id ON model_logs(client_id);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- Insert seed data for federation clients (5-7 simulated clients)
INSERT INTO federation_clients (name, status, health_records_count, last_update)
VALUES 
    ('Client-Hospital-A', 'active', 120, CURRENT_TIMESTAMP),
    ('Client-Clinic-B', 'active', 85, CURRENT_TIMESTAMP),
    ('Client-Medical-Center-C', 'active', 95, CURRENT_TIMESTAMP),
    ('Client-Wellness-D', 'active', 70, CURRENT_TIMESTAMP),
    ('Client-Health-Lab-E', 'active', 110, CURRENT_TIMESTAMP),
    ('Client-Research-Institute-F', 'active', 105, CURRENT_TIMESTAMP),
    ('Client-Community-Health-G', 'active', 90, CURRENT_TIMESTAMP)
ON CONFLICT (name) DO NOTHING;
