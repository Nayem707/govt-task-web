import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router'
import { login } from '../../../features/auth'

const fieldClass =
  'mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100'

export default function Login() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // shortcut: session is stored in Redux only, swap this when a real auth API exists
  function signIn(role) {
    dispatch(login({ name: email.split('@')[0] || 'User', email, role }))
    navigate(role === 'admin' ? '/admin' : '/app')
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        signIn('user')
      }}
    >
      <h1 className="text-2xl font-semibold">Log in</h1>
      <p className="mt-2 text-sm text-slate-400">
        Local session only. Pick a role to open that layout.
      </p>
      <label className="mt-6 block text-sm text-slate-400">
        Email
        <input
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className={fieldClass}
        />
      </label>
      <label className="mt-4 block text-sm text-slate-400">
        Password
        <input
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className={fieldClass}
        />
      </label>
      <button
        type="submit"
        className="mt-6 w-full rounded-lg bg-sky-600 py-2 font-medium hover:bg-sky-500"
      >
        Continue as user
      </button>
      <button
        type="button"
        className="mt-3 w-full rounded-lg border border-slate-700 py-2 font-medium hover:bg-slate-800"
        onClick={(event) => {
          if (!event.currentTarget.form.reportValidity()) return
          signIn('admin')
        }}
      >
        Continue as admin
      </button>
      <p className="mt-5 text-center text-sm text-slate-400">
        No account?{' '}
        <Link to="/register" className="text-sky-400 hover:underline">
          Register
        </Link>
      </p>
    </form>
  )
}
