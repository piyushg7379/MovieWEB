import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  info: null,
};


export const movieSlice = createSlice({
  name: 'movie',
  initialState,
  reducers: {
   loadmovie : (state , action) => {
    state.info = action.payload;
   },

   removemovie : (state , action) => {
    state.info = null;
   }
  },
});

// Export the auto-generated actions
export const { loadmovie , removemovie } = movieSlice.actions;

// Export the reducer
export default movieSlice.reducer;