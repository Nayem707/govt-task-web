import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router'
import { logout } from './authSlice'

export default function LogoutButton() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  return (
    <button
      type="button"
      className="text-sm text-slate-400 hover:text-white"
      onClick={() => {
        dispatch(logout())
        navigate('/')
      }}
    >
      Log out
    </button>
  )
}
