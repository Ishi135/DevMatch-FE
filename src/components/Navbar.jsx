import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { removeUser } from '../redux/userSlice'
import api from '../utils/api'

const Navbar = () => {
  const user = useSelector(state => state.user)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await api.post('/logout')
    } catch {
      // ignore — clear client state regardless
    }
    dispatch(removeUser())
    navigate('/login')
  }

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between shadow-md">
      <Link to="/feed" className="text-2xl font-bold text-pink-500 tracking-tight">
        💻 DevTinder
      </Link>

      {user && (
        <div className="flex items-center gap-6">
          <Link to="/feed"        className="hover:text-pink-400 transition-colors text-sm font-medium">Feed</Link>
          <Link to="/connections" className="hover:text-pink-400 transition-colors text-sm font-medium">Connections</Link>
          <Link to="/requests"    className="hover:text-pink-400 transition-colors text-sm font-medium">Requests</Link>
          <Link to="/profile"     className="hover:text-pink-400 transition-colors text-sm font-medium">Profile</Link>

          <div className="flex items-center gap-3 ml-4 border-l border-gray-700 pl-4">
            <span className="text-sm text-gray-300">{user.firstName}</span>
            {user.photoUrl
              ? <img src={user.photoUrl} alt="avatar" className="w-8 h-8 rounded-full object-cover" />
              : <div className="w-8 h-8 rounded-full bg-pink-600 flex items-center justify-center text-xs font-bold">
                  {user.firstName?.[0]?.toUpperCase()}
                </div>
            }
            <button
              onClick={handleLogout}
              className="bg-pink-600 hover:bg-pink-700 text-white text-sm px-3 py-1.5 rounded-lg transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
