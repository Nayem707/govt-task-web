import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link, useLocation, useNavigate } from 'react-router'
import { login, resolvePostLoginPath } from '../../../features/auth'

const fieldClass =
  'mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100'

export default function Register() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function onSubmit(event) {
    event.preventDefault()
    const user = { name, email, role: 'user' }
    dispatch(login(user))
    navigate(resolvePostLoginPath(user, location.state?.from), { replace: true })
  }

  return (
    <form onSubmit={onSubmit}>
      <h1 className="text-2xl font-semibold">Create account</h1>
      <p className="mt-2 text-sm text-slate-400">Registers a local user session.</p>
      <label className="mt-6 block text-sm text-slate-400">
        Name
        <input
          required
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className={fieldClass}
        />
      </label>
      <label className="mt-4 block text-sm text-slate-400">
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
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className={fieldClass}
        />
      </label>
      <button
        type="submit"
        className="mt-6 w-full rounded-lg bg-sky-600 py-2 font-medium hover:bg-sky-500"
      >
        Register
      </button>
      <p className="mt-5 text-center text-sm text-slate-400">
        Already registered?{' '}
        <Link to="/login" className="text-sky-400 hover:underline">
          Log in
        </Link>
      </p>
    </form>
  )
}
