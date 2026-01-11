'use client'

import Button from '@/components/ui/Button'
import Container from '@/components/ui/Container'
import { useAuth } from '@/context/AuthContext'
import { useRouter } from 'next/navigation'

export default function DashboardNavbar() {
  const { signOut } = useAuth()
  const router = useRouter()

  const handleLogout = async () => {
    await signOut()
    router.push('/')
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-sm">
 
        <div className="p-2 flex h-16 items-center justify-between">

          <span className="font-bold text-lg">Catalyst</span>

          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>

        </div>
    </nav>
  )
}
