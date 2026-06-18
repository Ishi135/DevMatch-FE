import { createSlice } from '@reduxjs/toolkit'

const userSlice = createSlice({
  name: 'user',
  initialState: null,
  reducers: {
    addUser:    (state, action) => action.payload,
    updateUser: (state, action) => ({ ...state, ...action.payload }),
    removeUser: () => null,
  },
})

export const { addUser, updateUser, removeUser } = userSlice.actions
export default userSlice.reducer
