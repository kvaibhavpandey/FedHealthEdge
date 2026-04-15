'use client'

import React, { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/app/contexts/AuthContext'
import { demoService } from '@/app/services/demoService'
import { Plus, AlertCircle } from 'lucide-react'

interface HealthRecord {
  id: number
  age?: number
  gender?: string
  blood_pressure_systolic?: number
  blood_pressure_diastolic?: number
  cholesterol?: number
  glucose?: number
  bmi?: number
  smoking_status?: string
  risk_score?: number
  created_at: string
  updated_at: string
}

export default function HealthRecordsPage() {
  const [records, setRecords] = useState<HealthRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    blood_pressure_systolic: '',
    blood_pressure_diastolic: '',
    cholesterol: '',
    glucose: '',
    bmi: '',
    smoking_status: '',
  })

  const { token, isDemoMode } = useAuth()
  const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000'

  useEffect(() => {
    fetchRecords()
  }, [token, isDemoMode])

  async function fetchRecords() {
    try {
      if (isDemoMode) {
        // Use demo data
        const demoRecords = demoService.getHealthRecords()
        setRecords(demoRecords as unknown as HealthRecord[])
        setError(null)
      } else if (token) {
        // Fetch from backend
        const response = await fetch(`${BACKEND_URL}/health/records`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        })

        if (response.ok) {
          const data = await response.json()
          setRecords(data)
          setError(null)
        } else {
          setError('Failed to load health records')
        }
      }
    } catch (err) {
      console.error('[v0] Error fetching records:', err)
      setError('Error loading health records')
    } finally {
      setLoading(false)
    }
  }

  async function handleAddRecord(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    try {
      const response = await fetch(`${BACKEND_URL}/health/records`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          age: formData.age ? parseInt(formData.age) : null,
          gender: formData.gender || null,
          blood_pressure_systolic: formData.blood_pressure_systolic ? parseInt(formData.blood_pressure_systolic) : null,
          blood_pressure_diastolic: formData.blood_pressure_diastolic ? parseInt(formData.blood_pressure_diastolic) : null,
          cholesterol: formData.cholesterol ? parseFloat(formData.cholesterol) : null,
          glucose: formData.glucose ? parseFloat(formData.glucose) : null,
          bmi: formData.bmi ? parseFloat(formData.bmi) : null,
          smoking_status: formData.smoking_status || null,
        }),
      })

      if (response.ok) {
        await fetchRecords()
        setShowForm(false)
        setFormData({
          age: '',
          gender: '',
          blood_pressure_systolic: '',
          blood_pressure_diastolic: '',
          cholesterol: '',
          glucose: '',
          bmi: '',
          smoking_status: '',
        })
      } else {
        setError('Failed to add health record')
      }
    } catch (err) {
      console.error('[v0] Error adding record:', err)
      setError('Error adding health record')
    }
  }

  function getRiskLevel(score?: number): string {
    if (!score) return 'Unknown'
    if (score < 0.3) return 'Low'
    if (score < 0.6) return 'Moderate'
    if (score < 0.8) return 'High'
    return 'Very High'
  }

  function getRiskColor(score?: number): string {
    if (!score) return 'bg-gray-100'
    if (score < 0.3) return 'bg-green-100'
    if (score < 0.6) return 'bg-yellow-100'
    if (score < 0.8) return 'bg-orange-100'
    return 'bg-red-100'
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Health Records</h1>
          <p className="text-sm text-gray-600 mt-1">Manage your health data</p>
        </div>
        <Button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 hover:bg-blue-700 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Record
        </Button>
      </div>

      {showForm && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">New Health Record</h3>
          <form onSubmit={handleAddRecord} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                <Input
                  type="number"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  placeholder="Enter your age"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 text-sm"
                >
                  <option value="">Select gender</option>
                  <option value="M">Male</option>
                  <option value="F">Female</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">BP Systolic (mmHg)</label>
                <Input
                  type="number"
                  value={formData.blood_pressure_systolic}
                  onChange={(e) => setFormData({ ...formData, blood_pressure_systolic: e.target.value })}
                  placeholder="120"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">BP Diastolic (mmHg)</label>
                <Input
                  type="number"
                  value={formData.blood_pressure_diastolic}
                  onChange={(e) => setFormData({ ...formData, blood_pressure_diastolic: e.target.value })}
                  placeholder="80"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Cholesterol (mg/dL)</label>
                <Input
                  type="number"
                  value={formData.cholesterol}
                  onChange={(e) => setFormData({ ...formData, cholesterol: e.target.value })}
                  placeholder="200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Glucose (mg/dL)</label>
                <Input
                  type="number"
                  value={formData.glucose}
                  onChange={(e) => setFormData({ ...formData, glucose: e.target.value })}
                  placeholder="100"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">BMI</label>
                <Input
                  type="number"
                  step="0.1"
                  value={formData.bmi}
                  onChange={(e) => setFormData({ ...formData, bmi: e.target.value })}
                  placeholder="25.0"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Smoking Status</label>
                <select
                  value={formData.smoking_status}
                  onChange={(e) => setFormData({ ...formData, smoking_status: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 text-sm"
                >
                  <option value="">Select status</option>
                  <option value="no">No</option>
                  <option value="yes">Yes</option>
                  <option value="former">Former</option>
                </select>
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded text-red-700 text-sm flex gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <div className="flex gap-2 pt-4">
              <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                Save Record
              </Button>
              <Button
                type="button"
                onClick={() => setShowForm(false)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-900"
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      {error && !showForm && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm flex gap-2">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <Card className="p-12 text-center">
          <p className="text-gray-500">Loading health records...</p>
        </Card>
      ) : records.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-gray-500">No health records yet. Add your first record to get started.</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {records.map((record) => (
            <Card key={record.id} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Record from {new Date(record.created_at).toLocaleDateString()}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">{new Date(record.created_at).toLocaleString()}</p>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${getRiskColor(record.risk_score)}`}>
                  Risk: {getRiskLevel(record.risk_score)}
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {record.age && (
                  <div>
                    <p className="text-xs text-gray-600">Age</p>
                    <p className="text-lg font-semibold text-gray-900">{record.age}</p>
                  </div>
                )}
                {record.gender && (
                  <div>
                    <p className="text-xs text-gray-600">Gender</p>
                    <p className="text-lg font-semibold text-gray-900">{record.gender === 'M' ? 'Male' : 'Female'}</p>
                  </div>
                )}
                {record.bmi && (
                  <div>
                    <p className="text-xs text-gray-600">BMI</p>
                    <p className="text-lg font-semibold text-gray-900">{record.bmi.toFixed(1)}</p>
                  </div>
                )}
                {record.cholesterol && (
                  <div>
                    <p className="text-xs text-gray-600">Cholesterol</p>
                    <p className="text-lg font-semibold text-gray-900">{record.cholesterol}</p>
                  </div>
                )}
                {record.blood_pressure_systolic && (
                  <div>
                    <p className="text-xs text-gray-600">BP</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {record.blood_pressure_systolic}/{record.blood_pressure_diastolic}
                    </p>
                  </div>
                )}
                {record.glucose && (
                  <div>
                    <p className="text-xs text-gray-600">Glucose</p>
                    <p className="text-lg font-semibold text-gray-900">{record.glucose}</p>
                  </div>
                )}
                {record.smoking_status && (
                  <div>
                    <p className="text-xs text-gray-600">Smoking</p>
                    <p className="text-lg font-semibold text-gray-900 capitalize">{record.smoking_status}</p>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
