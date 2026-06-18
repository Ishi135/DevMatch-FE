import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setFeed, removeFromFeed } from '../redux/feedSlice'
import UserCard from '../components/UserCard'
import api from '../utils/api'

const Feed = () => {
  const dispatch  = useDispatch()
  const { users, page, exhausted } = useSelector(state => state.feed)
  const [loading, setLoading]   = useState(false)
  const [actioning, setActioning] = useState(false)
  const [error, setError]       = useState('')

  const fetchFeed = async () => {
    if (loading || exhausted) return
    setLoading(true)
    setError('')
    try {
      const { data } = await api.get(`/feed?page=${page}&limit=10`)
      dispatch(setFeed(data))
    } catch {
      setError('Failed to load feed')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (users.length === 0 && !exhausted) fetchFeed()
  }, [])

  useEffect(() => {
    if (users.length === 0 && !exhausted && !loading) fetchFeed()
  }, [users.length])

  const handleAction = async (userId, status) => {
    setActioning(true)
    try {
      await api.post(`/request/send/${status}/${userId}`)
      dispatch(removeFromFeed(userId))
    } catch {
      setError('Action failed, please try again')
    } finally {
      setActioning(false)
    }
  }

  const current = users[0]

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 py-10">
      {error && <p className="text-red-400 mb-4 text-sm">{error}</p>}

      {loading && !current && (
        <div className="w-full max-w-sm bg-gray-900 rounded-2xl overflow-hidden animate-pulse">
          <div className="h-64 bg-gray-800" />
          <div className="p-5 space-y-3">
            <div className="h-5 bg-gray-700 rounded w-2/3" />
            <div className="h-4 bg-gray-700 rounded w-full" />
            <div className="h-4 bg-gray-700 rounded w-5/6" />
          </div>
        </div>
      )}

      {!loading && exhausted && users.length === 0 && (
        <div className="text-center">
          <p className="text-4xl mb-4">😴</p>
          <p className="text-white text-xl font-semibold mb-2">All caught up!</p>
          <p className="text-gray-400 text-sm">No more devs to swipe on right now. Check back later.</p>
        </div>
      )}

      {current && (
        <UserCard
          user={current}
          loading={actioning}
          onInterested={() => handleAction(current._id, 'interested')}
          onPass={() => handleAction(current._id, 'ignore')}
        />
      )}

      {users.length > 1 && (
        <p className="text-gray-600 text-xs mt-4">{users.length - 1} more dev{users.length - 1 !== 1 ? 's' : ''} in queue</p>
      )}
    </div>
  )
}

export default Feed
