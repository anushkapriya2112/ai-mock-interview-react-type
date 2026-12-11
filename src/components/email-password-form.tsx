import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/auth/auth-provider'

type EmailPasswordFormProps = {
  mode: 'sign-in' | 'sign-up'
}

export const EmailPasswordForm = ({ mode }: EmailPasswordFormProps) => {
  const navigate = useNavigate()
  const { configured } = useAuth()
  const [name, setName] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const isSignUp = mode === 'sign-up'

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!supabase) return

    setBusy(true)
    setError('')

    if (isSignUp) {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: name.trim(),
            avatar_url: imageUrl.trim(),
          },
        },
      })

      setBusy(false)
      if (signUpError) {
        setError(signUpError.message)
      } else if (!data.session) {
        setError('Supabase is still requiring email confirmation. Turn off Confirm email in the Supabase Auth settings.')
      } else {
        navigate('/', { replace: true })
      }
      return
    }

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })
    setBusy(false)

    if (signInError) {
      setError(signInError.message)
      return
    }
    navigate('/', { replace: true })
  }

  return (
    <section className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
      <h1 className="mb-2 text-2xl font-semibold">{isSignUp ? 'Create your account' : 'Welcome back'}</h1>
      <p className="mb-6 text-sm text-gray-600">{isSignUp ? 'Sign up with your email and a password.' : 'Sign in with your email and password.'}</p>

      {!configured && (
        <p className="mb-4 rounded-md bg-amber-50 p-3 text-sm text-amber-900">
          Add your Supabase URL and publishable key to the local environment file to enable authentication.
        </p>
      )}

      <form className="space-y-4" onSubmit={submit}>
        {isSignUp && (
          <>
            <div className="space-y-2">
              <label className="block text-sm font-medium" htmlFor="full-name">Name</label>
              <input
                id="full-name"
                autoComplete="name"
                className="w-full rounded-md border px-3 py-2"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                disabled={!configured || busy}
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium" htmlFor="image-url">Profile image URL (optional)</label>
              <input
                id="image-url"
                className="w-full rounded-md border px-3 py-2"
                type="url"
                placeholder="https://example.com/photo.jpg"
                value={imageUrl}
                onChange={(event) => setImageUrl(event.target.value)}
                disabled={!configured || busy}
              />
            </div>
          </>
        )}
        <div className="space-y-2">
          <label className="block text-sm font-medium" htmlFor="email">Email address</label>
          <input
            id="email"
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
        <div className="space-y-2">
          <label className="block text-sm font-medium" htmlFor="password">Password</label>
          <input
            id="password"
            autoComplete={isSignUp ? 'new-password' : 'current-password'}
            className="w-full rounded-md border px-3 py-2"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength={6}
            required
            disabled={!configured || busy}
          />
          {!isSignUp && (
            <div className="text-right">
              <Link className="text-sm font-medium underline" to="/forgot-password">Forgot password?</Link>
            </div>
          )}
        </div>
        <button className="w-full rounded-md bg-black px-4 py-2 text-white disabled:opacity-50" disabled={!configured || busy}>
          {busy ? 'Please wait…' : isSignUp ? 'Create account' : 'Sign in'}
        </button>
      </form>

      {error && <p className="mt-4 text-sm text-red-700" role="alert">{error}</p>}
      <p className="mt-6 text-sm text-gray-600">
        {isSignUp ? 'Already have an account? ' : 'New here? '}
        <Link className="font-medium text-black underline" to={isSignUp ? '/signin' : '/signup'}>
          {isSignUp ? 'Sign in' : 'Create an account'}
        </Link>
      </p>
    </section>
  )
}
