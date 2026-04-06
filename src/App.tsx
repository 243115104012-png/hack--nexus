import React from 'react';
import { Toaster } from 'react-hot-toast';
import { Provider } from 'react-redux';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import { store } from './store';

// Components
import Navbar from './components/Navbar';

// Pages
import DashboardPage from './pages/DashboardPage';
import NotFoundPage from './pages/NotFoundPage';
import {
  HackathonsPage,
  HackathonDetailPage,
  TeamFormationPage,
  ProjectSubmissionPage,
  JudgingPage,
  MentorshipPage,
  AnalyticsPage,
} from './pages/ComingSoonPage';

// Theme Configuration
const theme = createTheme({
  palette: {
    primary: {
      main: '#0066FF',
      light: '#3385FF',
      dark: '#0052CC',
    },
    secondary: {
      main: '#8B5CF6',
      light: '#A78BFA',
      dark: '#7C3AED',
    },
    success: {
      main: '#10B981',
    },
    warning: {
      main: '#F59E0B',
    },
    error: {
      main: '#EF4444',
    },
    background: {
      default: '#F9FAFB',
      paper: '#FFFFFF',
    },
  },
  typography: {
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif',
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
        },
      },
    },
  },
});

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <Box sx={{ flex: 1 }}>
        {children}
      </Box>
    </Box>
  );
};

// Main App Component
const AppContent: React.FC = () => {
  return (
    <Routes>
      {/* Protected Routes */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/hackathons"
        element={
          <ProtectedRoute>
            <HackathonsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/hackathons/:hackathonId"
        element={
          <ProtectedRoute>
            <HackathonDetailPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teams"
        element={
          <ProtectedRoute>
            <TeamFormationPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/projects/submit"
        element={
          <ProtectedRoute>
            <ProjectSubmissionPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/judging"
        element={
          <ProtectedRoute>
            <JudgingPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/mentorship"
        element={
          <ProtectedRoute>
            <MentorshipPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/analytics"
        element={
          <ProtectedRoute>
            <AnalyticsPage />
          </ProtectedRoute>
        }
      />

      {/* Catch all */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          <AppContent />
        </Router>
        <Toaster position="top-right" />
      </ThemeProvider>
    </Provider>
  );
}
