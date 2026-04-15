'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/app/contexts/AuthContext'
import { LogOut, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from './ThemeToggle'

export function DashboardHeader() {
  const { user, logout, isDemoMode } = useAuth()
  const router = useRouter()
  const [showMenu, setShowMenu] = useState(false)

  function handleLogout() {
    logout()
    router.push('/login')
  }

  return (
    <>
      {isDemoMode && (
        <div className="bg-chart-4/20 border-b border-chart-4/30 px-6 py-2 text-center text-sm text-chart-4 font-medium">
          Demo Mode - Viewing sample data
        </div>
      )}
      <header className="bg-card border-b border-border shadow-sm">
        <div className="px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
            <p className="text-sm text-foreground/60">Welcome back, {user?.full_name || user?.username}</p>
          </div>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-muted transition-colors"
          >
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-primary" />
            </div>
            <div className="text-left hidden sm:block">
              <p className="text-sm font-medium text-foreground">{user?.username}</p>
              <p className="text-xs text-foreground/50">{user?.email}</p>
            </div>
          </button>

          {showMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-popover border border-border rounded-lg shadow-lg z-50">
              <div className="p-4 border-b border-border">
                <p className="text-sm font-medium text-foreground">{user?.full_name || user?.username}</p>
                <p className="text-xs text-foreground/50">{user?.email}</p>
              </div>
              <button
                onClick={handleLogout}
                className="w-full px-4 py-2 text-left text-destructive hover:bg-destructive/10 flex items-center gap-2 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          )}
          </div>
        </div>
      </div>
      </header>
    </>
  )
}
