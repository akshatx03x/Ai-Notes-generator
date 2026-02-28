import { createSlice } from '@reduxjs/toolkit'

export const userSlice = createSlice({
  name: 'user',
  initialState: {
    userData: null,
  },
  reducers: {
    serUserData: (state, action)=>{
        state.userData = action.payload
    }
  },
})

export const { setUserData } = userSlice.actions

export default userSlice.reducer