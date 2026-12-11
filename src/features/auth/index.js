export { default as LogoutButton } from './LogoutButton.jsx'
export { login, logout } from './authSlice.js'
export { default as authReducer } from './authSlice.js'

export function homeFor(user) {
  return user.role === 'admin' ? '/admin' : '/app'
}
