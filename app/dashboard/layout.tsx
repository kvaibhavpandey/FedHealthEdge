'use client'

import React from 'react'
import { ProtectedRoute } from '@/app/components/ProtectedRoute'
import { DashboardSidebar } from '@/app/components/DashboardSidebar'
import { DashboardHeader } from '@/app/components/DashboardHeader'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ProtectedRoute>
      <div className="flex h-screen bg-muted">
        <DashboardSidebar />
        <div className="flex-1 flex flex-col">
          <DashboardHeader />
          <main className="flex-1 overflow-auto p-6">
            {children}
          </main>
        </div>
      </div>
    </ProtectedRoute>
  )
}
