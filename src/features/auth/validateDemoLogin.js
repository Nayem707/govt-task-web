/** Client-side demo login checks only — not credential verification. */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateDemoLogin({ email, password }) {
  const trimmedEmail = String(email ?? '').trim()
  const trimmedPassword = String(password ?? '')

  if (!trimmedEmail || !trimmedPassword) {
    return { ok: false, message: 'ইমেইল ও পাসওয়ার্ড প্রয়োজন।' }
  }

  if (!EMAIL_PATTERN.test(trimmedEmail)) {
    return { ok: false, message: 'সঠিক ইমেইল ঠিকানা দিন।' }
  }

  return { ok: true, email: trimmedEmail, password: trimmedPassword }
}
