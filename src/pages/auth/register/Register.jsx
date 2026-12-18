import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link, useLocation, useNavigate } from 'react-router'
import {
  login,
  resolvePostLoginPath,
  validateDemoLogin,
} from '../../../features/auth'

const fieldClass =
  'mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100'

export default function Register() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [formError, setFormError] = useState('')

  function onSubmit(event) {
    event.preventDefault()
    const trimmedName = name.trim()
    if (!trimmedName) {
      setFormError('নাম প্রয়োজন।')
      return
    }

    const result = validateDemoLogin({ email, password })
    if (!result.ok) {
      setFormError(result.message)
      return
    }

    // Demo session only — password is never stored in Redux or browser storage.
    const user = {
      name: trimmedName,
      email: result.email,
      role: 'user',
    }
    setFormError('')
    dispatch(login(user))
    navigate(resolvePostLoginPath(user, location.state?.from), { replace: true })
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <h1 className="text-2xl font-semibold">Create account</h1>
      <p className="mt-2 text-sm text-slate-400">
        Registers a local demo user session. Not production authentication.
      </p>
      <label className="mt-6 block text-sm text-slate-400">
        Name
        <input
          autoComplete="name"
          value={name}
          onChange={(event) => {
            setName(event.target.value)
            if (formError) setFormError('')
          }}
          className={fieldClass}
        />
      </label>
      <label className="mt-4 block text-sm text-slate-400">
        Email
        <input
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            if (formError) setFormError('')
          }}
          className={fieldClass}
        />
      </label>
      <label className="mt-4 block text-sm text-slate-400">
        Password
        <input
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value)
            if (formError) setFormError('')
          }}
          className={fieldClass}
        />
      </label>
      {formError ? (
        <p role="alert" className="mt-4 text-sm text-red-400">
          {formError}
        </p>
      ) : null}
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
