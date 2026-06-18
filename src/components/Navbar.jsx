import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { removeUser } from '../redux/userSlice'
import api from '../utils/api'
import { resetFeed } from '../redux/feedSlice'
import { setConnections, setRequests } from '../redux/connectionSlice'
import { resetChat } from '../redux/chatSlice'
import { disconnectSocket } from '../utils/socket'

const Navbar = () => {
  const user        = useSelector(state => state.user)
  const connCount   = useSelector(state => state.connections.connections.length)
  const reqCount    = useSelector(state => state.connections.requests.length)
  const dispatch    = useDispatch()
  const navigate    = useNavigate()

  const handleLogout = async () => {
    try {
      await api.post('/logout')
    } catch {
      // ignore — clear client state regardless
    }
    disconnectSocket()
    dispatch(removeUser())
    dispatch(resetFeed())
    dispatch(setConnections([]))
    dispatch(setRequests([]))
    dispatch(resetChat())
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
          <Link to="/connections" className="relative hover:text-pink-400 transition-colors text-sm font-medium">
            Connections
            {connCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-pink-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center leading-none">
                {connCount > 9 ? '9+' : connCount}
              </span>
            )}
          </Link>
          <Link to="/requests"    className="relative hover:text-pink-400 transition-colors text-sm font-medium">
            Requests
            {reqCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-pink-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center leading-none">
                {reqCount > 9 ? '9+' : reqCount}
              </span>
            )}
          </Link>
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
