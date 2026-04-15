'use client'

import React, { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/app/contexts/AuthContext'
import { demoService } from '@/app/services/demoService'
import { AlertCircle } from 'lucide-react'

interface FederationRound {
  id: number
  round_number: number
  status: string
  num_clients?: number
  accuracy?: number
  loss?: number
  avg_client_accuracy?: number
  started_at?: string
  completed_at?: string
  created_at: string
  updated_at: string
}

interface FederationClient {
  id: number
  federation_round_id: number
  client_id?: string
  status: string
  num_samples?: number
  local_accuracy?: number
  local_loss?: number
  created_at: string
  updated_at: string
}

export default function FederationPage() {
  const [rounds, setRounds] = useState<FederationRound[]>([])
  const [participation, setParticipation] = useState<FederationClient[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedRound, setSelectedRound] = useState<FederationRound | null>(null)

  const { token, isDemoMode } = useAuth()
  const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000'

  useEffect(() => {
    Promise.all([fetchRounds(), fetchParticipation()])
  }, [token, isDemoMode])

  async function fetchRounds() {
    try {
      if (isDemoMode) {
        // Use demo data
        const demoRounds = demoService.getFederationRounds()
        setRounds(demoRounds as unknown as FederationRound[])
        setError(null)
        return
      }

      if (!token) return

      const response = await fetch(`${BACKEND_URL}/federation/rounds`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      })

      if (response.ok) {
        const data = await response.json()
        setRounds(data)
        setError(null)
      } else {
        setError('Failed to load federation rounds')
      }
    } catch (err) {
      console.error('[v0] Error fetching rounds:', err)
      setError('Error loading federation rounds')
    } finally {
      setLoading(false)
    }
  }

  async function fetchParticipation() {
    try {
      if (isDemoMode) {
        // Use demo data
        const demoClients = demoService.getFederationClients()
        setParticipation(demoClients as unknown as FederationClient[])
        setLoading(false)
        return
      }

      if (!token) return

      const response = await fetch(`${BACKEND_URL}/federation/clients`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      })

      if (response.ok) {
        const data = await response.json()
        setParticipation(data)
      }
    } catch (err) {
      console.error('[v0] Error fetching participation:', err)
    }
  }

  function getStatusColor(status: string): string {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'in_progress':
        return 'bg-blue-100 text-blue-800'
      case 'failed':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Federation</h1>
        <p className="text-sm text-gray-600 mt-1">View federated learning rounds and your participation</p>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm flex gap-2">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <Card className="p-12 text-center">
          <p className="text-gray-500">Loading federation data...</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Rounds List */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-semibold text-gray-900">Federation Rounds</h2>
            {rounds.length === 0 ? (
              <Card className="p-8 text-center">
                <p className="text-gray-500">No federation rounds yet</p>
              </Card>
            ) : (
              <div className="space-y-3">
                {rounds.map((round) => (
                  <Card
                    key={round.id}
                    className={`p-4 cursor-pointer transition-colors ${
                      selectedRound?.id === round.id
                        ? 'bg-blue-50 border-blue-200'
                        : 'hover:bg-gray-50'
                    }`}
                    onClick={() => setSelectedRound(round)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-gray-900">
                            Round {round.round_number}
                          </h3>
                          <span className={`px-2 py-1 rounded text-xs font-medium capitalize ${getStatusColor(round.status)}`}>
                            {round.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">
                          {round.num_clients} clients · Accuracy: {round.accuracy ? `${(round.accuracy * 100).toFixed(1)}%` : 'N/A'}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">
                          {new Date(round.completed_at || round.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Round Details */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Round Details</h2>
            {selectedRound ? (
              <Card className="p-6 space-y-4">
                <div>
                  <p className="text-xs text-gray-600">Round Number</p>
                  <p className="text-2xl font-bold text-gray-900">{selectedRound.round_number}</p>
                </div>
                <div className="border-t border-gray-200 pt-4">
                  <p className="text-xs text-gray-600">Status</p>
                  <p className={`text-sm font-semibold mt-1 capitalize ${getStatusColor(selectedRound.status).split(' ')[1]}`}>
                    {selectedRound.status}
                  </p>
                </div>
                <div className="border-t border-gray-200 pt-4">
                  <p className="text-xs text-gray-600">Participating Clients</p>
                  <p className="text-2xl font-bold text-gray-900">{selectedRound.num_clients}</p>
                </div>
                {selectedRound.accuracy !== null && selectedRound.accuracy !== undefined && (
                  <div className="border-t border-gray-200 pt-4">
                    <p className="text-xs text-gray-600">Accuracy</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {(selectedRound.accuracy * 100).toFixed(1)}%
                    </p>
                  </div>
                )}
                {selectedRound.loss !== null && selectedRound.loss !== undefined && (
                  <div className="border-t border-gray-200 pt-4">
                    <p className="text-xs text-gray-600">Loss</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {selectedRound.loss.toFixed(4)}
                    </p>
                  </div>
                )}
                <div className="border-t border-gray-200 pt-4">
                  <p className="text-xs text-gray-600">Started</p>
                  <p className="text-sm text-gray-900 mt-1">
                    {selectedRound.started_at 
                      ? new Date(selectedRound.started_at).toLocaleString()
                      : 'Not started'
                    }
                  </p>
                </div>
              </Card>
            ) : (
              <Card className="p-6 text-center">
                <p className="text-gray-500 text-sm">Select a round to view details</p>
              </Card>
            )}
          </div>
        </div>
      )}

      {/* Your Participation */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Participation</h2>
        {participation.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-gray-500">You haven&apos;t participated in any rounds yet</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {participation.map((client) => (
              <Card key={client.id} className="p-4">
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <p className="font-semibold text-gray-900">Round {client.federation_round_id}</p>
                    <span className={`px-2 py-1 rounded text-xs font-medium capitalize ${getStatusColor(client.status)}`}>
                      {client.status}
                    </span>
                  </div>
                  {client.num_samples && (
                    <div>
                      <p className="text-xs text-gray-600">Samples Contributed</p>
                      <p className="text-lg font-semibold text-gray-900">{client.num_samples}</p>
                    </div>
                  )}
                  {client.local_accuracy !== null && client.local_accuracy !== undefined && (
                    <div>
                      <p className="text-xs text-gray-600">Your Accuracy</p>
                      <p className="text-lg font-semibold text-gray-900">
                        {(client.local_accuracy * 100).toFixed(1)}%
                      </p>
                    </div>
                  )}
                  <p className="text-xs text-gray-500">
                    {new Date(client.created_at).toLocaleDateString()}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
