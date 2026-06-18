import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Feed from './pages/Feed'
import Connections from './pages/Connections'
import Requests from './pages/Requests'
import Profile from './pages/Profile'
import Chat from './pages/Chat'
import { getSocket, disconnectSocket } from './utils/socket'
import { addUnread } from './redux/chatSlice'
import ErrorBoundary from './components/ErrorBoundary'

const AppShell = () => {
  const user     = useSelector(state => state.user)
  const dispatch = useDispatch()
  const location = useLocation()

  useEffect(() => {
    if (!user) { disconnectSocket(); return }

    const socket = getSocket()

    const handleReceive = ({ fromUserId, message, timestamp }) => {
      // if user is currently on the chat page for this sender, Chat.jsx handles it
      if (location.pathname === `/chat/${fromUserId}`) return
      dispatch(addUnread(fromUserId))
    }

    socket.on('receive_message', handleReceive)
    return () => socket.off('receive_message', handleReceive)
  }, [user, location.pathname])

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      <Navbar />
      <ErrorBoundary>
      <Routes>
        <Route path="/login"   element={<Login />} />
        <Route path="/signup"  element={<Signup />} />

        <Route path="/feed" element={
          <ProtectedRoute><Feed /></ProtectedRoute>
        } />
        <Route path="/connections" element={
          <ProtectedRoute><Connections /></ProtectedRoute>
        } />
        <Route path="/requests" element={
          <ProtectedRoute><Requests /></ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute><Profile /></ProtectedRoute>
        } />
        <Route path="/chat/:userId" element={
          <ProtectedRoute><Chat /></ProtectedRoute>
        } />

        <Route path="*" element={<Navigate to="/feed" replace />} />
      </Routes>
      </ErrorBoundary>
    </div>
  )
}

const App = () => (
  <BrowserRouter>
    <AppShell />
  </BrowserRouter>
)

export default App
