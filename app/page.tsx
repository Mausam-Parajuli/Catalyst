'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'

import LandingNavbar from '@/components/landing/LandingNavbar'
import HeroSection from '@/components/landing/HeroSection'
import AboutSection from '@/components/landing/About'
import FeatureSection from '@/components/landing/FeatureSection'

export default function Home() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard')
    }
  }, [user, loading, router])

  if (loading) return null

  return (
    <>
      <LandingNavbar />
      <HeroSection />
      <FeatureSection />
      <AboutSection />
      {/* ADD MORE SECTIONS BELOW */}
    </>
  )
}
