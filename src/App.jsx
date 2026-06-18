import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Feed from './pages/Feed'
import Connections from './pages/Connections'
import Requests from './pages/Requests'
import Profile from './pages/Profile'

// Placeholder pages for sprints 3-6
const ComingSoon = ({ label }) => (
  <div className="min-h-screen bg-gray-950 flex items-center justify-center">
    <p className="text-gray-400 text-xl">{label} — coming soon</p>
  </div>
)

const App = () => (
  <BrowserRouter>
    <div className="min-h-screen bg-gray-950 flex flex-col">
      <Navbar />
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
          <ProtectedRoute><ComingSoon label="Chat" /></ProtectedRoute>
        } />

        <Route path="*" element={<Navigate to="/feed" replace />} />
      </Routes>
    </div>
  </BrowserRouter>
)

export default App
