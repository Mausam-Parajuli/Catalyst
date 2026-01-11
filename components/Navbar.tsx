'use client'

import Link from 'next/link'
import { supabase } from '@/lib/supabaseClient'
import { useAuth } from '@/context/AuthContext'
import Button from '@/components/ui/Button'
import Container from '@/components/ui/Container'

export default function Navbar() {
  const { user } = useAuth()

  return (
    <nav className="border-b bg-white">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <h1 className="font-bold">Catalyst</h1>

          {user ? (
            <Button variant="outline" onClick={() => supabase.auth.signOut()}>
              Logout
            </Button>
          ) : (
            <Link href="/signin">
              <Button>Sign In</Button>
            </Link>
          )}
        </div>
      </Container>
    </nav>
  )
}
