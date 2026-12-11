import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '@/auth/auth-provider'
import { supabase } from '@/lib/supabase'

export const ForgotPasswordPage = () => {
  const { configured } = useAuth()
  const [email, setEmail] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!supabase) return

    setBusy(true)
    setError('')
    setMessage('')
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/reset-password`,
    })
    setBusy(false)

    if (resetError) setError(resetError.message)
    else setMessage('If an account exists for that email, Supabase will send a password reset link.')
  }

  return (
    <section className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
      <h1 className="mb-2 text-2xl font-semibold">Reset your password</h1>
      <p className="mb-6 text-sm text-gray-600">Enter your account email and we’ll send you a reset link.</p>
      <form className="space-y-4" onSubmit={submit}>
        <div className="space-y-2">
          <label className="block text-sm font-medium" htmlFor="reset-email">Email address</label>
          <input
            id="reset-email"
            autoComplete="email"
            className="w-full rounded-md border px-3 py-2"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            disabled={!configured || busy}
          />
        </div>
        <button className="w-full rounded-md bg-black px-4 py-2 text-white disabled:opacity-50" disabled={!configured || busy}>
          {busy ? 'Sending…' : 'Send reset link'}
        </button>
      </form>
      {message && <p className="mt-4 text-sm text-green-800" role="status">{message}</p>}
      {error && <p className="mt-4 text-sm text-red-700" role="alert">{error}</p>}
      <p className="mt-6 text-sm text-gray-600"><Link className="font-medium underline" to="/signin">Back to sign in</Link></p>
    </section>
  )
}
