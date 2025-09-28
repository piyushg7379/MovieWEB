import { configureStore } from '@reduxjs/toolkit';
import movieReducer from '../reducers/movieSlice';
import tvReducer from '../reducers/tvSlice';
import personReducer from '../reducers/personSlice';
import popularReducer  from '../reducers/popularSlice';

export const store = configureStore({
  reducer: {
    movie : movieReducer ,
    tv : tvReducer , 
    person : personReducer , 
    popular : popularReducer ,
  }, // Reducers will be added here later
});