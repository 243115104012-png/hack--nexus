// Auth Types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
  username: string;
  firstName: string;
  lastName: string;
  userRole: string;
  phone?: string;
  country?: string;
}

// Hackathon Types
export interface HackathonFilters {
  status?: 'draft' | 'published' | 'ongoing' | 'completed' | 'cancelled';
  page?: number;
  limit?: number;
  sort?: string;
}

// Team Types
export interface TeamFormationRequest {
  suggestedTeamSize: number;
  topN?: number;
}

// Project Types
export interface ProjectSubmissionData {
  name: string;
  description: string;
  problemStatement: string;
  solutionApproach: string;
  targetAudience: string;
  githubRepositoryUrl: string;
  demoLink?: string;
  videoLink?: string;
  technologiesUsed: string[];
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// UI State Types
export interface Toast {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
}

export interface LoadingState {
  isLoading: boolean;
  error: string | null;
}
