import { configureStore } from '@reduxjs/toolkit';
import todosReducer from './todosSlice';
import devTools from 'remote-redux-devtools';

export const store = configureStore({
  reducer: {
    todos: todosReducer,
  },
  devTools: process.env.NODE_ENV !== 'production', // enable DevTools
});
