import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  info: null,
};


export const popularSlice = createSlice({
  name: 'popular',
  initialState,
  reducers: {
   loadpopular : (state , action) => {
    state.info = action.payload;
   },

   removepopular : (state , action) => {
    state.info = null;
   }
  },
});

// Export the auto-generated actions
export const { loadpopular , removepopular } = popularSlice.actions;

// Export the reducer
export default popularSlice.reducer;