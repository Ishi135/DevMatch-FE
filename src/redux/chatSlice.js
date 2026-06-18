import { createSlice } from '@reduxjs/toolkit'

const chatSlice = createSlice({
  name: 'chat',
  initialState: { unreadCounts: {} },
  reducers: {
    addUnread: (state, action) => {
      const uid = action.payload
      state.unreadCounts[uid] = (state.unreadCounts[uid] || 0) + 1
    },
    clearUnread: (state, action) => {
      delete state.unreadCounts[action.payload]
    },
    resetChat: () => ({ unreadCounts: {} }),
  },
})

export const { addUnread, clearUnread, resetChat } = chatSlice.actions
export default chatSlice.reducer
