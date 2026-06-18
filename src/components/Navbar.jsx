import { useState } from 'react'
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
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = async () => {
    setMenuOpen(false)
    try { await api.post('/logout') } catch {}
    disconnectSocket()
    dispatch(removeUser())
    dispatch(resetFeed())
    dispatch(setConnections([]))
    dispatch(setRequests([]))
    dispatch(resetChat())
    navigate('/login')
  }

  const close = () => setMenuOpen(false)

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 shadow-md relative">
      <div className="flex items-center justify-between">
        <Link to="/feed" className="text-2xl font-bold text-pink-500 tracking-tight">
          💻 DevTinder
        </Link>

        {user && (
          <>
            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-6">
              <Link to="/feed" className="hover:text-pink-400 transition-colors text-sm font-medium">Feed</Link>

              <Link to="/connections" className="relative hover:text-pink-400 transition-colors text-sm font-medium">
                Connections
                {connCount > 0 && (
                  <span className="absolute -top-2 -right-3 bg-pink-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center leading-none">
                    {connCount > 9 ? '9+' : connCount}
                  </span>
                )}
              </Link>

              <Link to="/requests" className="relative hover:text-pink-400 transition-colors text-sm font-medium">
                Requests
                {reqCount > 0 && (
                  <span className="absolute -top-2 -right-3 bg-pink-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center leading-none">
                    {reqCount > 9 ? '9+' : reqCount}
                  </span>
                )}
              </Link>

              <Link to="/profile" className="hover:text-pink-400 transition-colors text-sm font-medium">Profile</Link>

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

            {/* Mobile hamburger */}
            <button
              className="md:hidden flex flex-col gap-1.5 p-1"
              onClick={() => setMenuOpen(o => !o)}
              aria-label="Toggle menu"
            >
              <span className={`block w-6 h-0.5 bg-white transition-transform ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-6 h-0.5 bg-white transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-6 h-0.5 bg-white transition-transform ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </>
        )}
      </div>

      {/* Mobile dropdown */}
      {user && menuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-gray-900 border-t border-gray-800 z-50 px-6 py-4 flex flex-col gap-4">
          <Link to="/feed"        onClick={close} className="text-sm font-medium hover:text-pink-400">Feed</Link>
          <Link to="/connections" onClick={close} className="text-sm font-medium hover:text-pink-400 flex items-center gap-2">
            Connections {connCount > 0 && <span className="bg-pink-500 text-white text-xs px-1.5 py-0.5 rounded-full">{connCount}</span>}
          </Link>
          <Link to="/requests"    onClick={close} className="text-sm font-medium hover:text-pink-400 flex items-center gap-2">
            Requests {reqCount > 0 && <span className="bg-pink-500 text-white text-xs px-1.5 py-0.5 rounded-full">{reqCount}</span>}
          </Link>
          <Link to="/profile"     onClick={close} className="text-sm font-medium hover:text-pink-400">Profile</Link>
          <button onClick={handleLogout} className="text-left text-sm font-medium text-pink-400 hover:text-pink-300">
            Logout
          </button>
        </div>
      )}
    </nav>
  )
}

export default Navbar
