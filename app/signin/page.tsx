'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { FcGoogle } from 'react-icons/fc'
import { FaFacebookF } from 'react-icons/fa'

export default function SignIn() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function signInEmail() {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (!error) router.push('/dashboard')
  }

  async function signUpEmail() {
    const { error } = await supabase.auth.signUp({ email, password })
    if (!error) router.push('/dashboard')
  }

  async function oauth(provider: 'google' | 'facebook') {
    await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: `${location.origin}/dashboard` },
    })
  }

  return (
    <Container>
      <div className="max-w-md w-full bg-blac p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-6">Sign In</h1>

        <div className="space-y-4">
          <Input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />

          <Button onClick={signInEmail}>Sign In</Button>
          <Button variant="outline" onClick={signUpEmail}>
            Sign Up
          </Button>
        </div>

        <div className="mt-6 text-center text-gray-500">or continue with</div>

        <div className="mt-4 flex flex-col gap-3">
          <Button variant="google" onClick={() => oauth('google')}>
            <FcGoogle size={20} /> Continue with Google
          </Button>
          <Button variant="facebook" onClick={() => oauth('facebook')}>
            <FaFacebookF size={20} /> Continue with Facebook
          </Button>
        </div>
      </div>
    </Container>
  )
}
