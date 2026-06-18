import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { setConnections } from '../redux/connectionSlice'
import api from '../utils/api'

const Connections = () => {
  const dispatch     = useDispatch()
  const connections  = useSelector(state => state.connections.connections)
  const unreadCounts = useSelector(state => state.chat.unreadCounts)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  useEffect(() => {
    const fetch = async () => {
      setLoading(true)
      try {
        const { data } = await api.get('/connections')
        dispatch(setConnections(data.data))
      } catch {
        setError('Failed to load connections')
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  if (loading) return (
    <div className="flex-1 px-6 py-8 max-w-5xl mx-auto w-full">
      <div className="h-8 w-48 bg-gray-800 rounded-lg mb-6 animate-pulse" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-gray-900 rounded-2xl overflow-hidden animate-pulse">
            <div className="h-40 bg-gray-800" />
            <div className="p-4 space-y-2">
              <div className="h-4 bg-gray-700 rounded w-2/3" />
              <div className="h-3 bg-gray-700 rounded w-full" />
              <div className="h-8 bg-gray-700 rounded-xl mt-3" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  if (error) return (
    <div className="flex-1 flex items-center justify-center">
      <p className="text-red-400">{error}</p>
    </div>
  )

  if (connections.length === 0) return (
    <div className="flex-1 flex flex-col items-center justify-center gap-2">
      <p className="text-4xl">🤝</p>
      <p className="text-white text-xl font-semibold">No connections yet</p>
      <p className="text-gray-400 text-sm">Start swiping to match with other devs!</p>
    </div>
  )

  return (
    <div className="flex-1 px-6 py-8 max-w-5xl mx-auto w-full">
      <h1 className="text-white text-2xl font-bold mb-6">
        Connections <span className="text-pink-500">({connections.length})</span>
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {connections.map(user => (
          <div key={user._id} className="bg-gray-900 rounded-2xl overflow-hidden">
            <div className="h-40 bg-gray-800 overflow-hidden">
              {user.photoUrl
                ? <img src={user.photoUrl} alt={user.firstName} className="w-full h-full object-cover" />
                : <div className="w-full h-full flex items-center justify-center text-5xl font-bold text-gray-600">
                    {user.firstName?.[0]?.toUpperCase()}
                  </div>
              }
            </div>

            <div className="p-4">
              <p className="text-white font-semibold">{user.firstName} {user.lastName}</p>
              {user.age && <p className="text-gray-500 text-xs mb-1">{user.age}{user.gender ? ` · ${user.gender}` : ''}</p>}
              {user.bio && <p className="text-gray-400 text-sm line-clamp-2 mb-3">{user.bio}</p>}

              {user.skills?.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-3">
                  {user.skills.slice(0, 4).map(s => (
                    <span key={s} className="bg-blue-900 text-blue-300 text-xs px-2 py-0.5 rounded-full">{s}</span>
                  ))}
                </div>
              )}

              <Link
                to={`/chat/${user._id}`}
                className="relative flex items-center justify-center gap-2 w-full bg-pink-600 hover:bg-pink-700 text-white text-sm font-semibold py-2 rounded-xl transition-colors"
              >
                Message
                {unreadCounts[user._id] > 0 && (
                  <span className="bg-white text-pink-600 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center leading-none">
                    {unreadCounts[user._id] > 9 ? '9+' : unreadCounts[user._id]}
                  </span>
                )}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Connections
