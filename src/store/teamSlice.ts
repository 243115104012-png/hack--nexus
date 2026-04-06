import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  skills: string[];
  avatar?: string;
}

export interface TeamSuggestion {
  potentialMembers: TeamMember[];
  teamSize: number;
  compatibilityScore: number;
  diversityScore: number;
  skillBalanceScore: number;
}

export interface Team {
  id: string;
  name: string;
  description: string;
  leaderId: string;
  members: TeamMember[];
  hackathoId: string;
  status: 'active' | 'disbanded' | 'completed';
  compatibilityScore: number;
  trackId?: string;
}

export interface TeamState {
  teams: Team[];
  currentTeam: Team | null;
  suggestions: TeamSuggestion[];
  isLoading: boolean;
  error: string | null;
}

const initialState: TeamState = {
  teams: [],
  currentTeam: null,
  suggestions: [],
  isLoading: false,
  error: null,
};

const teamSlice = createSlice({
  name: 'team',
  initialState,
  reducers: {
    fetchStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    fetchSuccess: (state, action: PayloadAction<Team[]>) => {
      state.isLoading = false;
      state.teams = action.payload;
    },
    fetchFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    setCurrentTeam: (state, action: PayloadAction<Team>) => {
      state.currentTeam = action.payload;
    },
    setSuggestions: (state, action: PayloadAction<TeamSuggestion[]>) => {
      state.suggestions = action.payload;
    },
    createTeamStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    createTeamSuccess: (state, action: PayloadAction<Team>) => {
      state.isLoading = false;
      state.teams.push(action.payload);
      state.currentTeam = action.payload;
    },
    createTeamFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    addMemberStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    addMemberSuccess: (state, action: PayloadAction<TeamMember>) => {
      state.isLoading = false;
      if (state.currentTeam) {
        state.currentTeam.members.push(action.payload);
      }
    },
    addMemberFailure: (state, action: PayloadAction<string>) => {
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
  setCurrentTeam,
  setSuggestions,
  createTeamStart,
  createTeamSuccess,
  createTeamFailure,
  addMemberStart,
  addMemberSuccess,
  addMemberFailure,
  clearError,
} = teamSlice.actions;

export default teamSlice.reducer;
