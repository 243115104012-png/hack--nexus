import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import hackathonReducer from './hackathonSlice';
import teamReducer from './teamSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    hackathon: hackathonReducer,
    team: teamReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
