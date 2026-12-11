import { useSelector } from 'react-redux'

export default function AdminHome() {
  const user = useSelector((state) => state.auth.user)

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-sm font-medium tracking-wide text-amber-300">Admin</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Overview</h1>
      <p className="mt-4 max-w-xl text-slate-400">
        Signed in as {user.name}. This layout is only for the admin role.
      </p>
    </main>
  )
}
