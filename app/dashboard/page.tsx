'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import Container from '@/components/ui/Container'

export default function Dashboard() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) {
      router.push('/')
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <Container>
        <p className="mt-6">Loading session...</p>
      </Container>
    )
  }

  return (
    <>
    <Container>
      <h1 className="text-2xl font-bold mt-6">Dashboard</h1>
      <p className="text-slate-600">Welcome {user?.email}</p>
    </Container>
    </>
  )
}
