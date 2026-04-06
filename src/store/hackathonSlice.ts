import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Hackathon {
  id: string;
  name: string;
  description: string;
  status: 'draft' | 'published' | 'ongoing' | 'completed' | 'cancelled';
  startDate: string;
  endDate: string;
  location: string;
  maxParticipants: number;
  participantsCount: number;
  teamsCount: number;
  projectsSubmitted: number;
  theme: string;
  prizePool: number;
}

export interface HackathonState {
  hackathons: Hackathon[];
  currentHackathon: Hackathon | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: HackathonState = {
  hackathons: [],
  currentHackathon: null,
  isLoading: false,
  error: null,
};

const hackathonSlice = createSlice({
  name: 'hackathon',
  initialState,
  reducers: {
    fetchStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    fetchSuccess: (state, action: PayloadAction<Hackathon[]>) => {
      state.isLoading = false;
      state.hackathons = action.payload;
    },
    fetchFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    setCurrentHackathon: (state, action: PayloadAction<Hackathon>) => {
      state.currentHackathon = action.payload;
    },
    createHackathonStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    createHackathonSuccess: (state, action: PayloadAction<Hackathon>) => {
      state.isLoading = false;
      state.hackathons.push(action.payload);
    },
    createHackathonFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  fetchStart,
  fetchSuccess,
  fetchFailure,
  setCurrentHackathon,
  createHackathonStart,
  createHackathonSuccess,
  createHackathonFailure,
  clearError,
} = hackathonSlice.actions;

export default hackathonSlice.reducer;
