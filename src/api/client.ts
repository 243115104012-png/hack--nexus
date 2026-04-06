import axios, { AxiosInstance, AxiosError } from 'axios';

// Create axios instance
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// ==================== AUTH API ====================

export const authAPI = {
  register: (data: {
    email: string;
    password: string;
    username: string;
    firstName: string;
    lastName: string;
    userRole: string;
  }) => apiClient.post('/auth/register', data),

  login: (email: string, password: string) =>
    apiClient.post('/auth/login', { email, password }),

  verifyEmail: (token: string) =>
    apiClient.post('/auth/verify-email', { token }),

  refreshToken: (refreshToken: string) =>
    apiClient.post('/auth/refresh', { refresh_token: refreshToken }),

  oauthCallback: (provider: string, code: string) =>
    apiClient.post('/auth/oauth/callback', { provider, code }),
};

// ==================== USER API ====================

export const userAPI = {
  getProfile: (userId: string) => apiClient.get(`/users/${userId}`),

  updateProfile: (userId: string, data: any) =>
    apiClient.put(`/users/${userId}`, data),

  addSkill: (userId: string, data: any) =>
    apiClient.post(`/users/${userId}/skills`, data),

  addInterest: (userId: string, data: any) =>
    apiClient.post(`/users/${userId}/interests`, data),

  getRegistrations: (userId: string) =>
    apiClient.get(`/users/${userId}/registrations`),

  getPerformanceReport: (userId: string, hackathonId?: string) =>
    apiClient.get(`/users/${userId}/performance-report`, {
      params: { hackathon_id: hackathonId },
    }),
};

// ==================== HACKATHON API ====================

export const hackathonAPI = {
  createHackathon: (data: any) => apiClient.post('/hackathons', data),

  getAllHackathons: (params?: any) =>
    apiClient.get('/hackathons', { params }),

  getHackathonById: (hackathonId: string) =>
    apiClient.get(`/hackathons/${hackathonId}`),

  updateHackathon: (hackathonId: string, data: any) =>
    apiClient.put(`/hackathons/${hackathonId}`, data),

  addTrack: (hackathonId: string, data: any) =>
    apiClient.post(`/hackathons/${hackathonId}/tracks`, data),

  registerForHackathon: (hackathonId: string, data: any) =>
    apiClient.post(`/hackathons/${hackathonId}/register`, data),

  cancelRegistration: (hackathonId: string) =>
    apiClient.delete(`/hackathons/${hackathonId}/register`),

  getAnalytics: (hackathonId: string) =>
    apiClient.get(`/hackathons/${hackathonId}/analytics`),

  getLeaderboard: (hackathonId: string, params?: any) =>
    apiClient.get(`/hackathons/${hackathonId}/leaderboard`, { params }),
};

// ==================== TEAM API ====================

export const teamAPI = {
  createTeam: (hackathonId: string, data: any) =>
    apiClient.post(`/hackathons/${hackathonId}/teams`, data),

  getTeamSuggestions: (hackathonId: string, data: any) =>
    apiClient.post(`/hackathons/${hackathonId}/teams/suggestions`, data),

  getTeamById: (teamId: string) => apiClient.get(`/teams/${teamId}`),

  inviteMember: (teamId: string, data: any) =>
    apiClient.post(`/teams/${teamId}/members/invite`, data),

  acceptInvite: (teamId: string, inviteId: string) =>
    apiClient.post(`/teams/${teamId}/members/accept-invite/${inviteId}`, {}),

  getTeamMetrics: (teamId: string) =>
    apiClient.get(`/teams/${teamId}/metrics`),
};

// ==================== PROJECT API ====================

export const projectAPI = {
  createProject: (teamId: string, data: any) =>
    apiClient.post(`/teams/${teamId}/projects`, data),

  submitProject: (projectId: string, data: any) =>
    apiClient.post(`/projects/${projectId}/submit`, data),

  getProjectById: (projectId: string) =>
    apiClient.get(`/projects/${projectId}`),

  uploadAttachment: (projectId: string, file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return apiClient.post(`/projects/${projectId}/attachments`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  getAIEvaluation: (projectId: string) =>
    apiClient.get(`/projects/${projectId}/ai-evaluation`),
};

// ==================== JUDGING API ====================

export const judgingAPI = {
  assignJudge: (hackathonId: string, data: any) =>
    apiClient.post(`/hackathons/${hackathonId}/judges`, data),

  getJudgingQueue: (params?: any) =>
    apiClient.get('/judgings/queue', { params }),

  evaluateProject: (data: any) => apiClient.post('/judgings/evaluate', data),

  getEvaluations: (projectId: string) =>
    apiClient.get(`/projects/${projectId}/evaluations`),
};

// ==================== MENTORSHIP API ====================

export const mentorshipAPI = {
  createMentorProfile: (data: any) =>
    apiClient.post('/mentors/profile', data),

  getMentorSuggestions: (hackathonId: string, teamId: string, data: any) =>
    apiClient.post(
      `/hackathons/${hackathonId}/teams/${teamId}/mentor-suggestions`,
      data
    ),

  assignMentor: (hackathonId: string, teamId: string, data: any) =>
    apiClient.post(
      `/hackathons/${hackathonId}/teams/${teamId}/mentor-assignment`,
      data
    ),

  scheduleMentorSession: (assignmentId: string, data: any) =>
    apiClient.post(`/mentorship-assignments/${assignmentId}/sessions`, data),

  completeMentorSession: (sessionId: string, data: any) =>
    apiClient.post(`/mentorship-sessions/${sessionId}/complete`, data),
};

// ==================== COMMUNICATION API ====================

export const communicationAPI = {
  sendMessage: (data: any) => apiClient.post('/messages', data),

  getChatRoomMessages: (roomId: string, params?: any) =>
    apiClient.get(`/chat-rooms/${roomId}/messages`, { params }),

  createChatRoom: (teamId: string, data: any) =>
    apiClient.post(`/teams/${teamId}/chat-rooms`, data),

  postChatMessage: (roomId: string, data: any) =>
    apiClient.post(`/chat-rooms/${roomId}/messages`, data),
};

// ==================== NOTIFICATIONS API ====================

export const notificationsAPI = {
  getNotifications: (params?: any) =>
    apiClient.get('/notifications', { params }),

  markAsRead: (notificationId: string) =>
    apiClient.put(`/notifications/${notificationId}/read`, {}),
};

export default apiClient;
