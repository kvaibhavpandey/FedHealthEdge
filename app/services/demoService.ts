// Mock data service for demo mode

export interface DemoUser {
  id: string
  username: string
  email: string
  full_name: string
}

export interface DemoHealthRecord {
  id: string
  user_id: string
  age: number
  blood_pressure_systolic: number
  blood_pressure_diastolic: number
  cholesterol: number
  glucose: number
  bmi: number
  risk_score: number
  timestamp: string
}

export interface DemoFederationRound {
  id: string
  round_number: number
  status: 'in_progress' | 'completed'
  accuracy: number
  loss: number
  completed_clients: number
  total_clients: number
  created_at: string
  completed_at: string | null
}

// Demo user
export const DEMO_USER: DemoUser = {
  id: 'demo-user-1',
  username: 'demo_user',
  email: 'demo@fedhealthedge.com',
  full_name: 'Demo User',
}

// Demo health records
export const DEMO_HEALTH_RECORDS: DemoHealthRecord[] = [
  {
    id: '1',
    user_id: DEMO_USER.id,
    age: 45,
    blood_pressure_systolic: 128,
    blood_pressure_diastolic: 82,
    cholesterol: 210,
    glucose: 105,
    bmi: 26.5,
    risk_score: 0.42,
    timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    user_id: DEMO_USER.id,
    age: 45,
    blood_pressure_systolic: 125,
    blood_pressure_diastolic: 80,
    cholesterol: 200,
    glucose: 100,
    bmi: 26.2,
    risk_score: 0.38,
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    user_id: DEMO_USER.id,
    age: 45,
    blood_pressure_systolic: 122,
    blood_pressure_diastolic: 78,
    cholesterol: 195,
    glucose: 98,
    bmi: 26.0,
    risk_score: 0.35,
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '4',
    user_id: DEMO_USER.id,
    age: 45,
    blood_pressure_systolic: 120,
    blood_pressure_diastolic: 76,
    cholesterol: 190,
    glucose: 95,
    bmi: 25.8,
    risk_score: 0.32,
    timestamp: new Date(Date.now()).toISOString(),
  },
]

// Demo federation rounds
export const DEMO_FEDERATION_ROUNDS: DemoFederationRound[] = [
  {
    id: 'round-1',
    round_number: 1,
    status: 'completed',
    accuracy: 0.78,
    loss: 0.52,
    completed_clients: 6,
    total_clients: 6,
    created_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    completed_at: new Date(Date.now() - 9.5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'round-2',
    round_number: 2,
    status: 'completed',
    accuracy: 0.82,
    loss: 0.41,
    completed_clients: 6,
    total_clients: 6,
    created_at: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    completed_at: new Date(Date.now() - 7.5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'round-3',
    round_number: 3,
    status: 'completed',
    accuracy: 0.85,
    loss: 0.35,
    completed_clients: 6,
    total_clients: 6,
    created_at: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    completed_at: new Date(Date.now() - 5.5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'round-4',
    round_number: 4,
    status: 'completed',
    accuracy: 0.87,
    loss: 0.29,
    completed_clients: 6,
    total_clients: 6,
    created_at: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    completed_at: new Date(Date.now() - 3.5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'round-5',
    round_number: 5,
    status: 'completed',
    accuracy: 0.89,
    loss: 0.24,
    completed_clients: 6,
    total_clients: 6,
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    completed_at: new Date(Date.now() - 1.5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'round-6',
    round_number: 6,
    status: 'in_progress',
    accuracy: 0.91,
    loss: 0.19,
    completed_clients: 5,
    total_clients: 6,
    created_at: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    completed_at: null,
  },
]

export const demoService = {
  getUser(): DemoUser {
    return DEMO_USER
  },

  getHealthRecords(): DemoHealthRecord[] {
    return DEMO_HEALTH_RECORDS
  },

  getFederationRounds(): DemoFederationRound[] {
    return DEMO_FEDERATION_ROUNDS
  },

  getDashboardStats() {
    const rounds = this.getFederationRounds()
    const completedRounds = rounds.filter((r) => r.status === 'completed')
    const latestRound = rounds[rounds.length - 1]

    return {
      total_rounds: rounds.length,
      completed_rounds: completedRounds.length,
      total_clients: 6,
      latest_accuracy: latestRound?.accuracy || 0,
      accuracy_data: rounds.map((r) => ({
        name: `Round ${r.round_number}`,
        accuracy: r.accuracy,
        loss: r.loss,
      })),
    }
  },

  getModelMetrics() {
    return {
      current_accuracy: 0.91,
      previous_accuracy: 0.89,
      total_parameters: 1250000,
      inference_time_ms: 45,
      model_size_mb: 5.2,
    }
  },

  getFederationClients() {
    return [
      {
        id: '1',
        name: 'Hospital A',
        status: 'connected',
        last_update: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
        samples: 2847,
        rounds_completed: 6,
      },
      {
        id: '2',
        name: 'Hospital B',
        status: 'connected',
        last_update: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
        samples: 3142,
        rounds_completed: 6,
      },
      {
        id: '3',
        name: 'Clinic C',
        status: 'connected',
        last_update: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
        samples: 1256,
        rounds_completed: 5,
      },
      {
        id: '4',
        name: 'Medical Center D',
        status: 'connected',
        last_update: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
        samples: 2165,
        rounds_completed: 6,
      },
      {
        id: '5',
        name: 'Health Lab E',
        status: 'connected',
        last_update: new Date(Date.now() - 8 * 60 * 1000).toISOString(),
        samples: 1890,
        rounds_completed: 6,
      },
      {
        id: '6',
        name: 'Research Institute F',
        status: 'connecting',
        last_update: new Date(Date.now() - 3 * 1000).toISOString(),
        samples: 2234,
        rounds_completed: 5,
      },
    ]
  },
}
