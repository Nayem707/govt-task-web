import { createSlice } from '@reduxjs/toolkit'

/**
 * Demo/local session only — in-memory Redux user with a client-chosen role.
 * Not production authentication (no tokens, persistence, or credential checks).
 */
const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null },
  reducers: {
    login: (state, action) => {
      state.user = action.payload
    },
    logout: (state) => {
      state.user = null
    },
  },
})

export const { login, logout } = authSlice.actions
export default authSlice.reducer
