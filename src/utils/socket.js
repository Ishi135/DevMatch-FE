import { io } from 'socket.io-client'

let socket = null

const getToken = () =>
  document.cookie.split('; ').find(r => r.startsWith('token='))?.split('=')[1]

export const getSocket = () => {
  if (!socket) {
    socket = io(import.meta.env.VITE_API_URL || 'http://localhost:3000', {
      auth: { token: getToken() },
      withCredentials: true,
    })
  }
  return socket
}

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect()
    socket = null
  }
}
