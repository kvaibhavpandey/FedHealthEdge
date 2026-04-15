'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { demoService } from '@/app/services/demoService'

interface User {
  id: number
  email: string
  username: string
  full_name?: string
  is_active: boolean
  created_at: string
  updated_at: string
}

interface AuthContextType {
  user: User | null
  token: string | null
  loading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<void>
  register: (email: string, username: string, password: string, full_name?: string) => Promise<void>
  logout: () => void
  isAuthenticated: boolean
  isDemoMode: boolean
  loginAsDemo: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isDemoMode, setIsDemoMode] = useState(false)

  const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000'

  // Load token from localStorage on mount and check for demo mode
  useEffect(() => {
    const storedToken = localStorage.getItem('authToken')
    const demoMode = localStorage.getItem('demoMode') === 'true'
    
    if (demoMode) {
      // Auto-login as demo user
      const demoUser = demoService.getUser()
      setUser(demoUser as unknown as User)
      setIsDemoMode(true)
      setLoading(false)
    } else if (storedToken) {
      setToken(storedToken)
      // Verify token and get user info
      fetchCurrentUser(storedToken)
    } else {
      setLoading(false)
    }
  }, [])

  async function fetchCurrentUser(authToken: string) {
    try {
      const response = await fetch(`${BACKEND_URL}/auth/me`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json',
        },
      })

      if (response.ok) {
        const userData = await response.json()
        setUser(userData)
        setError(null)
      } else {
        // Token is invalid
        localStorage.removeItem('authToken')
        setToken(null)
        setUser(null)
      }
    } catch (err) {
      console.error('[v0] Error fetching current user:', err)
      setError('Failed to fetch user information')
    } finally {
      setLoading(false)
    }
  }

  async function login(email: string, password: string) {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch(`${BACKEND_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.detail || 'Login failed')
      }

      const data = await response.json()
      const newToken = data.access_token

      setToken(newToken)
      localStorage.setItem('authToken', newToken)

      // Fetch user info
      await fetchCurrentUser(newToken)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Login failed'
      setError(errorMessage)
      throw err
    } finally {
      setLoading(false)
    }
  }

  async function register(email: string, username: string, password: string, full_name?: string) {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch(`${BACKEND_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, username, password, full_name }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.detail || 'Registration failed')
      }

      const userData = await response.json()
      setUser(userData)
      setError(null)

      // Auto-login after registration
      await login(email, password)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Registration failed'
      setError(errorMessage)
      throw err
    } finally {
      setLoading(false)
    }
  }

  function logout() {
    setUser(null)
    setToken(null)
    setError(null)
    setIsDemoMode(false)
    localStorage.removeItem('authToken')
    localStorage.removeItem('demoMode')
  }

  function loginAsDemo() {
    const demoUser = demoService.getUser()
    setUser(demoUser as unknown as User)
    setIsDemoMode(true)
    localStorage.setItem('demoMode', 'true')
    setError(null)
  }

  const value: AuthContextType = {
    user,
    token,
    loading,
    error,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    isDemoMode,
    loginAsDemo,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
