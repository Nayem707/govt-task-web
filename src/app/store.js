import { configureStore } from '@reduxjs/toolkit'
import { authReducer } from '../features/auth'
import { counterReducer } from '../features/counter'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    counter: counterReducer,
  },
})
