import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { clearUnread } from '../redux/chatSlice'
import { getSocket } from '../utils/socket'
import api from '../utils/api'

const Chat = () => {
  const { userId: targetUserId } = useParams()
  const dispatch   = useDispatch()
  const currentUser = useSelector(state => state.user)
  const connections = useSelector(state => state.connections.connections)

  const [messages, setMessages] = useState([])
  const [input, setInput]       = useState('')
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')

  const bottomRef = useRef(null)

  const targetUser = connections.find(c => c._id === targetUserId)

  // load history + join socket room
  useEffect(() => {
    dispatch(clearUnread(targetUserId))

    const loadHistory = async () => {
      setLoading(true)
      try {
        const { data } = await api.get(`/chat/${targetUserId}`)
        setMessages(data.data)
      } catch {
        setError('Could not load chat history')
      } finally {
        setLoading(false)
      }
    }

    loadHistory()

    const socket = getSocket()
    socket.emit('join_room', { targetUserId })

    const handleReceive = ({ fromUserId, message, timestamp }) => {
      // skip our own echo — we already appended optimistically
      if (fromUserId === currentUser._id) return
      setMessages(prev => [...prev, { senderId: fromUserId, text: message, createdAt: timestamp }])
      dispatch(clearUnread(fromUserId))
    }

    socket.on('receive_message', handleReceive)
    return () => socket.off('receive_message', handleReceive)
  }, [targetUserId])

  // auto-scroll on new message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = e => {
    e.preventDefault()
    const text = input.trim()
    if (!text) return

    // optimistic append
    setMessages(prev => [...prev, {
      senderId: currentUser._id,
      text,
      createdAt: new Date().toISOString(),
    }])
    setInput('')

    getSocket().emit('send_message', { targetUserId, message: text })
  }

  const isMine = msg =>
    (msg.senderId?._id || msg.senderId)?.toString() === currentUser._id?.toString()

  return (
    <div className="flex-1 flex flex-col max-w-2xl mx-auto w-full px-4 py-6">

      {/* Header */}
      <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-800">
        <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-800 flex-shrink-0">
          {targetUser?.photoUrl
            ? <img src={targetUser.photoUrl} alt="" className="w-full h-full object-cover" />
            : <div className="w-full h-full flex items-center justify-center text-lg font-bold text-gray-500">
                {targetUser?.firstName?.[0]?.toUpperCase() ?? '?'}
              </div>
          }
        </div>
        <div>
          <p className="text-white font-semibold">
            {targetUser ? `${targetUser.firstName} ${targetUser.lastName}` : 'Chat'}
          </p>
          <p className="text-gray-500 text-xs">Connected dev</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto flex flex-col gap-2 mb-4 min-h-0">
        {loading && (
          <div className="flex flex-col gap-3 mt-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className={`flex ${i % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                <div className={`h-10 rounded-2xl animate-pulse bg-gray-800 ${i % 2 === 0 ? 'w-48' : 'w-36'}`} />
              </div>
            ))}
          </div>
        )}
        {error   && <p className="text-red-400  text-sm text-center mt-8">{error}</p>}

        {!loading && messages.length === 0 && !error && (
          <p className="text-gray-600 text-sm text-center mt-8">No messages yet. Say hi!</p>
        )}

        {messages.map((msg, i) => (
          <div key={i} className={`flex ${isMine(msg) ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[70%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed
              ${isMine(msg)
                ? 'bg-pink-600 text-white rounded-br-sm'
                : 'bg-gray-800 text-gray-100 rounded-bl-sm'
              }`}
            >
              <p>{msg.text}</p>
              <p className={`text-xs mt-1 ${isMine(msg) ? 'text-pink-200' : 'text-gray-500'}`}>
                {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <form onSubmit={sendMessage} className="flex gap-2">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type a message…"
          className="flex-1 bg-gray-800 text-white rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-pink-500 placeholder-gray-500"
        />
        <button
          type="submit"
          disabled={!input.trim()}
          className="bg-pink-600 hover:bg-pink-700 disabled:opacity-40 text-white px-5 py-3 rounded-xl text-sm font-semibold transition-colors"
        >
          Send
        </button>
      </form>
    </div>
  )
}

export default Chat
