import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setRequests, removeRequest } from '../redux/connectionSlice'
import api from '../utils/api'

const Requests = () => {
  const dispatch  = useDispatch()
  const requests  = useSelector(state => state.connections.requests)
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')
  const [acting, setActing]     = useState(null)

  useEffect(() => {
    const fetch = async () => {
      setLoading(true)
      try {
        const { data } = await api.get('/requests/received')
        dispatch(setRequests(data.data))
      } catch {
        setError('Failed to load requests')
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  const handleReview = async (requestId, status) => {
    setActing(requestId)
    dispatch(removeRequest(requestId))
    try {
      await api.post(`/request/review/${status}/${requestId}`)
    } catch {
      // already removed optimistically — nothing to revert in this sprint
    } finally {
      setActing(null)
    }
  }

  if (loading) return (
    <div className="flex-1 flex items-center justify-center">
      <p className="text-gray-400">Loading requests…</p>
    </div>
  )

  if (error) return (
    <div className="flex-1 flex items-center justify-center">
      <p className="text-red-400">{error}</p>
    </div>
  )

  if (requests.length === 0) return (
    <div className="flex-1 flex flex-col items-center justify-center gap-2">
      <p className="text-4xl">📭</p>
      <p className="text-white text-xl font-semibold">No pending requests</p>
      <p className="text-gray-400 text-sm">When someone is interested in you, they'll appear here.</p>
    </div>
  )

  return (
    <div className="flex-1 px-6 py-8 max-w-2xl mx-auto w-full">
      <h1 className="text-white text-2xl font-bold mb-6">
        Requests <span className="text-pink-500">({requests.length})</span>
      </h1>

      <div className="flex flex-col gap-4">
        {requests.map(req => {
          const user = req.fromUserId
          return (
            <div key={req._id} className="bg-gray-900 rounded-2xl p-4 flex items-center gap-4">
              <div className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0 bg-gray-800">
                {user.photoUrl
                  ? <img src={user.photoUrl} alt={user.firstName} className="w-full h-full object-cover" />
                  : <div className="w-full h-full flex items-center justify-center text-2xl font-bold text-gray-600">
                      {user.firstName?.[0]?.toUpperCase()}
                    </div>
                }
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold">{user.firstName} {user.lastName}</p>
                {user.bio && <p className="text-gray-400 text-sm truncate">{user.bio}</p>}
              </div>

              <div className="flex gap-2 flex-shrink-0">
                <button
                  onClick={() => handleReview(req._id, 'rejected')}
                  disabled={acting === req._id}
                  className="bg-gray-700 hover:bg-gray-600 disabled:opacity-50 text-white text-sm px-4 py-2 rounded-xl transition-colors"
                >
                  Reject
                </button>
                <button
                  onClick={() => handleReview(req._id, 'accepted')}
                  disabled={acting === req._id}
                  className="bg-pink-600 hover:bg-pink-700 disabled:opacity-50 text-white text-sm px-4 py-2 rounded-xl transition-colors"
                >
                  Accept
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Requests
