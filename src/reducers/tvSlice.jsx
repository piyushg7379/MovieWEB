import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  info: null,
};


export const tvSlice = createSlice({
  name: 'tv',
  initialState,
  reducers: {
   loadtv : (state , action) => {
    state.info = action.payload;
   },

   removetv : (state , action) => {
    state.info = null;
   }
  },
});

// Export the auto-generated actions
export const { loadtv , removetv } = tvSlice.actions;

// Export the reducer
export default tvSlice.reducer;