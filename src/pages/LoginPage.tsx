import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Container,
  Paper,
  TextField,
  Button,
  Box,
  Typography,
  Alert,
  CircularProgress,
  Divider,
  Stack,
} from '@mui/material';
import { Google as GoogleIcon, GitHub as GitHubIcon } from '@mui/icons-material';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { loginStart, loginSuccess, loginFailure } from '@/store/authSlice';
import { apiClient } from '@/api/client';
import toast from 'react-hot-toast';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { isLoading, error } = useAppSelector((state) => state.auth);
  const [socialLoading, setSocialLoading] = useState<'google' | 'github' | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      dispatch(loginStart());

      // Mock login since backend is not available
      // const response = await apiClient.post('/auth/login', {
      //   email: data.email,
      //   password: data.password,
      // });

      // Mock successful login response
      const mockUser = {
        id: 'mock-user-id',
        email: data.email,
        username: data.email.split('@')[0], // Extract username from email
        firstName: 'Mock',
        lastName: 'User',
        userRole: 'participant' as const,
        isVerified: true,
      };
      const mockToken = 'mock-jwt-token';
      const mockRefreshToken = 'mock-refresh-token';

      dispatch(
        loginSuccess({
          user: mockUser,
          token: mockToken,
          refreshToken: mockRefreshToken,
        }),
      );

      toast.success('Login successful!');
      navigate('/');
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Login failed. Please try again.';
      dispatch(loginFailure(errorMessage));
      toast.error(errorMessage);
    }
  };

  const handleSocialLogin = (provider: 'google' | 'github') => {
    setSocialLoading(provider);
    // Mock social login since backend OAuth is not implemented
    setTimeout(() => {
      const mockUser = {
        id: `mock-${provider}-id`,
        email: `user@${provider}.com`,
        username: `${provider}_user`,
        firstName: provider.charAt(0).toUpperCase() + provider.slice(1),
        lastName: 'User',
        userRole: 'participant' as const,
        isVerified: true,
      };
      const mockToken = `mock-${provider}-jwt-token`;
      const mockRefreshToken = `mock-${provider}-refresh-token`;

      dispatch(
        loginSuccess({
          user: mockUser,
          token: mockToken,
          refreshToken: mockRefreshToken,
        }),
      );

      toast.success(`${provider.charAt(0).toUpperCase() + provider.slice(1)} login successful!`);
      navigate('/');
      setSocialLoading(null);
    }, 1000); // Simulate loading delay
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
          py: 4,
        }}
      >
        <Paper
          elevation={3}
          sx={{
            p: 4,
            borderRadius: 2,
            width: '100%',
            boxShadow: '0 8px 32px rgba(0, 102, 255, 0.1)',
          }}
        >
          {/* Header */}
          <Box sx={{ mb: 3, textAlign: 'center' }}>
            <Typography
              variant="h4"
              component="h1"
              sx={{
                fontWeight: 700,
                mb: 1,
                background: 'linear-gradient(135deg, #0066FF 0%, #8B5CF6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              HackNexus
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Welcome back to the AI-powered hackathon platform
            </Typography>
          </Box>

          {/* Error Alert */}
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={2}>
              {/* Email Field */}
              <TextField
                fullWidth
                label="Email Address"
                type="email"
                placeholder="you@example.com"
                {...register('email')}
                error={!!errors.email}
                helperText={errors.email?.message}
                disabled={isLoading}
                autoComplete="email"
              />

              {/* Password Field */}
              <TextField
                fullWidth
                label="Password"
                type="password"
                placeholder="••••••••"
                {...register('password')}
                error={!!errors.password}
                helperText={errors.password?.message}
                disabled={isLoading}
                autoComplete="current-password"
              />

              {/* Forgot Password Link */}
              <Box sx={{ textAlign: 'right' }}>
                <Link
                  to="/forgot-password"
                  style={{
                    color: '#0066FF',
                    textDecoration: 'none',
                    fontSize: '14px',
                    fontWeight: 500,
                  }}
                >
                  Forgot password?
                </Link>
              </Box>

              {/* Submit Button */}
              <Button
                type="submit"
                fullWidth
                size="large"
                variant="contained"
                sx={{
                  mt: 2,
                  background: 'linear-gradient(135deg, #0066FF 0%, #0052CC 100%)',
                  textTransform: 'none',
                  fontSize: '16px',
                  fontWeight: 600,
                  py: 1.5,
                  '&:hover': {
                    background: 'linear-gradient(135deg, #0052CC 0%, #003D99 100%)',
                  },
                }}
                disabled={isLoading}
              >
                {isLoading ? (
                  <CircularProgress size={24} sx={{ color: 'white' }} />
                ) : (
                  'Sign In'
                )}
              </Button>
            </Stack>
          </form>

          {/* Divider */}
          <Divider sx={{ my: 3 }}>Or</Divider>

          {/* Social Login Buttons */}
          <Stack spacing={2}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<GoogleIcon />}
              onClick={() => handleSocialLogin('google')}
              disabled={socialLoading === 'google' || isLoading}
              sx={{
                color: '#1f2937',
                borderColor: '#e5e7eb',
                '&:hover': {
                  borderColor: '#0066FF',
                  backgroundColor: 'rgba(0, 102, 255, 0.05)',
                },
              }}
            >
              {socialLoading === 'google' ? (
                <CircularProgress size={20} />
              ) : (
                'Sign in with Google'
              )}
            </Button>

            <Button
              fullWidth
              variant="outlined"
              startIcon={<GitHubIcon />}
              onClick={() => handleSocialLogin('github')}
              disabled={socialLoading === 'github' || isLoading}
              sx={{
                color: '#1f2937',
                borderColor: '#e5e7eb',
                '&:hover': {
                  borderColor: '#0066FF',
                  backgroundColor: 'rgba(0, 102, 255, 0.05)',
                },
              }}
            >
              {socialLoading === 'github' ? (
                <CircularProgress size={20} />
              ) : (
                'Sign in with GitHub'
              )}
            </Button>
          </Stack>

          {/* Sign Up Link */}
          <Box sx={{ mt: 3, textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              Don't have an account?{' '}
              <Link
                to="/register"
                style={{
                  color: '#0066FF',
                  textDecoration: 'none',
                  fontWeight: 600,
                }}
              >
                Sign up here
              </Link>
            </Typography>
          </Box>

          {/* Legal Links */}
          <Box
            sx={{
              mt: 3,
              pt: 3,
              borderTop: '1px solid #e5e7eb',
              display: 'flex',
              justifyContent: 'center',
              gap: 2,
              fontSize: '12px',
            }}
          >
            <Link to="/privacy" style={{ color: '#6b7280', textDecoration: 'none' }}>
              Privacy
            </Link>
            <span style={{ color: '#d1d5db' }}>•</span>
            <Link to="/terms" style={{ color: '#6b7280', textDecoration: 'none' }}>
              Terms
            </Link>
            <span style={{ color: '#d1d5db' }}>•</span>
            <Link to="/contact" style={{ color: '#6b7280', textDecoration: 'none' }}>
              Contact
            </Link>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}
