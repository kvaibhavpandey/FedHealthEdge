'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/app/contexts/AuthContext'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Play } from 'lucide-react'

export default function Home() {
  const router = useRouter()
  const { isAuthenticated, loading, loginAsDemo } = useAuth()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted && !loading && isAuthenticated) {
      router.push('/dashboard')
    }
  }, [isAuthenticated, loading, router, mounted])

  const handleDemoLogin = () => {
    loginAsDemo()
    router.push('/dashboard')
  }

  if (!mounted || loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <div className="mb-4 inline-block h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
          <p className="text-foreground/60">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      {/* Animated background gradient */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/5 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-chart-1/5 blur-3xl"></div>
      </div>

      <div className="w-full max-w-3xl space-y-8">
        {/* Header Section */}
        <div className="space-y-6 text-center">
          <div className="inline-block">
            <div className="rounded-lg border border-border bg-card/50 backdrop-blur px-4 py-2">
              <p className="text-sm font-medium text-primary">Powered by Flower Framework</p>
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="text-6xl font-bold tracking-tight text-foreground sm:text-7xl">
              FedHealthEdge
            </h1>
            <p className="mx-auto max-w-2xl text-xl text-foreground/80">
              Privacy-preserving machine learning for healthcare
            </p>
            <p className="text-base text-foreground/60">
              Train better models together without sharing raw patient data
            </p>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="group rounded-xl border border-border/50 bg-card/50 backdrop-blur p-6 hover:border-primary/50 hover:bg-card/80 transition-all duration-300">
            <div className="w-10 h-10 rounded-lg bg-chart-1/20 flex items-center justify-center mb-4 group-hover:bg-chart-1/30 transition-colors">
              <svg className="w-6 h-6 text-chart-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="font-semibold text-foreground mb-2 text-lg">Private</h3>
            <p className="text-sm text-foreground/60">
              Data stays local. Only models are shared.
            </p>
          </div>

          <div className="group rounded-xl border border-border/50 bg-card/50 backdrop-blur p-6 hover:border-chart-2/50 hover:bg-card/80 transition-all duration-300">
            <div className="w-10 h-10 rounded-lg bg-chart-2/20 flex items-center justify-center mb-4 group-hover:bg-chart-2/30 transition-colors">
              <svg className="w-6 h-6 text-chart-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="font-semibold text-foreground mb-2 text-lg">Collaborative</h3>
            <p className="text-sm text-foreground/60">
              Train stronger models across institutions.
            </p>
          </div>

          <div className="group rounded-xl border border-border/50 bg-card/50 backdrop-blur p-6 hover:border-chart-3/50 hover:bg-card/80 transition-all duration-300">
            <div className="w-10 h-10 rounded-lg bg-chart-3/20 flex items-center justify-center mb-4 group-hover:bg-chart-3/30 transition-colors">
              <svg className="w-6 h-6 text-chart-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-semibold text-foreground mb-2 text-lg">Secure</h3>
            <p className="text-sm text-foreground/60">
              Enterprise-grade protection & compliance.
            </p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center pt-4">
          <Button 
            size="lg" 
            onClick={handleDemoLogin}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
          >
            <Play className="w-5 h-5" />
            Try Demo Now
          </Button>
          <Link href="/login" className="w-full sm:w-auto">
            <Button size="lg" variant="outline" className="w-full">
              Sign In
            </Button>
          </Link>
          <Link href="/register" className="w-full sm:w-auto">
            <Button size="lg" variant="ghost" className="w-full">
              Create Account
            </Button>
          </Link>
        </div>

        {/* Footer */}
        <div className="pt-8 text-center text-sm text-foreground/40 border-t border-border/30">
          <p>© 2026 FedHealthEdge. Building the future of privacy-preserving AI in healthcare.</p>
        </div>
      </div>
    </div>
  )
}
