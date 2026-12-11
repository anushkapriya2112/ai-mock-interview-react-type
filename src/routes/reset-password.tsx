import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/auth/auth-provider'
import { supabase } from '@/lib/supabase'

export const ResetPasswordPage = () => {
  const navigate = useNavigate()
  const { configured } = useAuth()
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!supabase) return

    setBusy(true)
    setError('')
    const { error: updateError } = await supabase.auth.updateUser({ password })
    setBusy(false)

    if (updateError) {
      setError(updateError.message)
      return
    }
    navigate('/', { replace: true })
  }

  return (
    <section className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
      <h1 className="mb-2 text-2xl font-semibold">Choose a new password</h1>
      <p className="mb-6 text-sm text-gray-600">Open this page from the password reset link sent to your email.</p>
      <form className="space-y-4" onSubmit={submit}>
        <div className="space-y-2">
          <label className="block text-sm font-medium" htmlFor="new-password">New password</label>
          <input
            id="new-password"
            autoComplete="new-password"
            className="w-full rounded-md border px-3 py-2"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength={6}
            required
            disabled={!configured || busy}
          />
        </div>
        <button className="w-full rounded-md bg-black px-4 py-2 text-white disabled:opacity-50" disabled={!configured || busy}>
          {busy ? 'Updating…' : 'Update password'}
        </button>
      </form>
      {error && <p className="mt-4 text-sm text-red-700" role="alert">{error}</p>}
    </section>
  )
}
