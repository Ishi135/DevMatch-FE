import { createSlice } from '@reduxjs/toolkit'

const feedSlice = createSlice({
  name: 'feed',
  initialState: { users: [], page: 1, exhausted: false },
  reducers: {
    setFeed: (state, action) => {
      state.users = [...state.users, ...action.payload.data]
      state.page  = action.payload.page + 1
      if (action.payload.data.length < action.payload.limit) state.exhausted = true
    },
    removeFromFeed: (state, action) => {
      state.users = state.users.filter(u => u._id !== action.payload)
    },
    resetFeed: () => ({ users: [], page: 1, exhausted: false }),
  },
})

export const { setFeed, removeFromFeed, resetFeed } = feedSlice.actions
export default feedSlice.reducer
