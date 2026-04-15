'use client'

import React, { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { useAuth } from '@/app/contexts/AuthContext'
import { demoService } from '@/app/services/demoService'
import { Activity, Users, TrendingUp, CheckCircle } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface Stats {
  total_rounds: number
  completed_rounds: number
  total_clients: number
  latest_accuracy?: number
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { token, isDemoMode } = useAuth()

  const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000'

  useEffect(() => {
    async function fetchStats() {
      try {
        if (isDemoMode) {
          // Use demo data
          const demoStats = demoService.getDashboardStats()
          setStats(demoStats as Stats)
        } else if (token) {
          // Fetch from backend
          const response = await fetch(`${BACKEND_URL}/federation/stats`, {
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
          })

          if (response.ok) {
            const data = await response.json()
            setStats(data)
          } else {
            setError('Failed to load statistics')
          }
        }
      } catch (err) {
        console.error('[v0] Error fetching stats:', err)
        setError('Error loading statistics')
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [token, isDemoMode])

  const chartData = [
    { name: 'Round 1', accuracy: 0.72, loss: 0.58 },
    { name: 'Round 2', accuracy: 0.76, loss: 0.52 },
    { name: 'Round 3', accuracy: 0.79, loss: 0.48 },
    { name: 'Round 4', accuracy: 0.81, loss: 0.45 },
    { name: 'Round 5', accuracy: 0.83, loss: 0.42 },
  ]

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-foreground/60">Total Rounds</p>
              <p className="text-3xl font-bold text-foreground mt-2">
                {loading ? '-' : stats?.total_rounds || 0}
              </p>
            </div>
            <div className="w-12 h-12 bg-chart-1/20 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-chart-1" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-foreground/60">Completed Rounds</p>
              <p className="text-3xl font-bold text-foreground mt-2">
                {loading ? '-' : stats?.completed_rounds || 0}
              </p>
            </div>
            <div className="w-12 h-12 bg-chart-2/20 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-chart-2" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-foreground/60">Active Clients</p>
              <p className="text-3xl font-bold text-foreground mt-2">
                {loading ? '-' : stats?.total_clients || 0}
              </p>
            </div>
            <div className="w-12 h-12 bg-chart-3/20 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-chart-3" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-foreground/60">Latest Accuracy</p>
              <p className="text-3xl font-bold text-foreground mt-2">
                {loading ? '-' : stats?.latest_accuracy ? `${(stats.latest_accuracy * 100).toFixed(1)}%` : 'N/A'}
              </p>
            </div>
            <div className="w-12 h-12 bg-chart-4/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-chart-4" />
            </div>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Model Accuracy Over Rounds</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="name" stroke="var(--foreground)" opacity={0.5} />
              <YAxis stroke="var(--foreground)" opacity={0.5} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}
                formatter={(value) => value.toFixed(3)}
              />
              <Line 
                type="monotone" 
                dataKey="accuracy" 
                stroke="var(--chart-1)" 
                dot={{ fill: 'var(--chart-1)', r: 4 }}
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Training Loss</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="name" stroke="var(--foreground)" opacity={0.5} />
              <YAxis stroke="var(--foreground)" opacity={0.5} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}
                formatter={(value) => value.toFixed(3)}
              />
              <Bar dataKey="loss" fill="var(--chart-4)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {[
            { event: 'Completed Round 5', time: '2 hours ago', status: 'success' },
            { event: 'Started Round 4', time: '4 hours ago', status: 'success' },
            { event: 'Completed Round 3', time: '6 hours ago', status: 'success' },
            { event: 'All clients synchronized', time: '1 day ago', status: 'info' },
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-4 pb-4 border-b border-border last:border-0">
              <div className={`w-3 h-3 rounded-full mt-2 ${item.status === 'success' ? 'bg-chart-2' : 'text-chart-1'}`} />
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{item.event}</p>
                <p className="text-xs text-foreground/50 mt-1">{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
