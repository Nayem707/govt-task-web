import { useCallback } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router'
import { logout } from './authSlice'

/** Clears demo auth state and returns to the public landing page. */
export function useLogout() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  return useCallback(() => {
    dispatch(logout())
    navigate('/')
  }, [dispatch, navigate])
}
