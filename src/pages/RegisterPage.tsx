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
  Stepper,
  Step,
  StepLabel,
  Stack,
  FormControlLabel,
  Checkbox,
  Autocomplete,
  Chip,
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { registerStart, registerSuccess, registerFailure } from '@/store/authSlice';
import { apiClient } from '@/api/client';
import toast from 'react-hot-toast';

const skillsList = [
  'JavaScript',
  'TypeScript',
  'Python',
  'Java',
  'C++',
  'React',
  'Vue',
  'Angular',
  'Node.js',
  'Django',
  'FastAPI',
  'MongoDB',
  'PostgreSQL',
  'AWS',
  'Docker',
  'Kubernetes',
  'Machine Learning',
  'Data Science',
  'UI/UX Design',
  'Product Management',
];

const registerSchema = z
  .object({
    firstName: z.string().min(2, 'First name must be at least 2 characters'),
    lastName: z.string().min(2, 'Last name must be at least 2 characters'),
    username: z.string().min(3, 'Username must be at least 3 characters').regex(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores'),
    email: z.string().email('Invalid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string(),
    skills: z.array(z.string()).min(1, 'Select at least one skill'),
    interests: z.array(z.string()).min(1, 'Select at least one interest'),
    acceptTerms: z.boolean().refine((val) => val === true, 'You must accept the terms'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type RegisterFormData = z.infer<typeof registerSchema>;

const steps = ['Basic Info', 'Skills & Interests', 'Confirm'];

export default function RegisterPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { isLoading, error } = useAppSelector((state) => state.auth);
  const [activeStep, setActiveStep] = useState(0);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    watch,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: 'onBlur',
    defaultValues: {
      skills: [],
      interests: [],
    },
  });

  const allValues = watch();

  const onSubmit = async (data: RegisterFormData) => {
    try {
      if (activeStep < steps.length - 1) {
        setActiveStep((prev) => prev + 1);
        return;
      }

      dispatch(registerStart());

      // Mock registration since backend is not available
      // const response = await apiClient.post('/auth/register', {
      //   email: data.email,
      //   password: data.password,
      //   username: data.username,
      //   first_name: data.firstName,
      //   last_name: data.lastName,
      //   user_role: 'participant', // Default role
      // });

      // const user = response.data;
      // const token = response.data.token;

      // Mock user data
      const mockUser = {
        id: 'mock-id',
        email: data.email,
        username: data.username,
        firstName: data.firstName,
        lastName: data.lastName,
        userRole: 'participant' as const,
        isVerified: false,
      };
      const mockToken = 'mock-jwt-token';

      dispatch(
        registerSuccess({
          user: mockUser,
          token: mockToken,
        }),
      );

      toast.success('Registration successful! Redirecting...');
      navigate('/'); // Navigate to dashboard
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.message || 'Registration failed. Please try again.';
      dispatch(registerFailure(errorMessage));
      toast.error(errorMessage);
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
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
              Join HackNexus
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Create your account and start building amazing projects
            </Typography>
          </Box>

          {/* Stepper */}
          <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
            {steps.map((label, index) => (
              <Step key={index}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          {/* Error Alert */}
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={2}>
              {/* Step 1: Basic Info */}
              {activeStep === 0 && (
                <>
                  <TextField
                    fullWidth
                    label="First Name"
                    placeholder="John"
                    {...register('firstName')}
                    error={!!errors.firstName}
                    helperText={errors.firstName?.message}
                    disabled={isLoading}
                    autoComplete="given-name"
                  />

                  <TextField
                    fullWidth
                    label="Last Name"
                    placeholder="Doe"
                    {...register('lastName')}
                    error={!!errors.lastName}
                    helperText={errors.lastName?.message}
                    disabled={isLoading}
                    autoComplete="family-name"
                  />

                  <TextField
                    fullWidth
                    label="Username"
                    placeholder="john_doe"
                    {...register('username')}
                    error={!!errors.username}
                    helperText={errors.username?.message}
                    disabled={isLoading}
                    autoComplete="username"
                  />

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

                  <TextField
                    fullWidth
                    label="Password"
                    type="password"
                    placeholder="••••••••"
                    {...register('password')}
                    error={!!errors.password}
                    helperText={errors.password?.message}
                    disabled={isLoading}
                    autoComplete="new-password"
                  />

                  <TextField
                    fullWidth
                    label="Confirm Password"
                    type="password"
                    placeholder="••••••••"
                    {...register('confirmPassword')}
                    error={!!errors.confirmPassword}
                    helperText={errors.confirmPassword?.message}
                    disabled={isLoading}
                    autoComplete="new-password"
                  />
                </>
              )}

              {/* Step 2: Skills & Interests */}
              {activeStep === 1 && (
                <>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mt: 2 }}>
                    Select Your Skills
                  </Typography>
                  <Controller
                    name="skills"
                    control={control}
                    render={({ field }) => (
                      <Autocomplete
                        {...field}
                        multiple
                        options={skillsList}
                        value={field.value || []}
                        onChange={(_, value) => field.onChange(value)}
                        renderTags={(value, getTagProps) =>
                          value.map((option, index) => (
                            <Chip
                              {...getTagProps({ index })}
                              label={option}
                              key={option}
                              sx={{
                                background: 'rgba(0, 102, 255, 0.1)',
                                color: '#0066FF',
                              }}
                            />
                          ))
                        }
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            placeholder="Search and select skills"
                            error={!!errors.skills}
                            helperText={errors.skills?.message}
                          />
                        )}
                      />
                    )}
                  />

                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mt: 3 }}>
                    Select Your Interests
                  </Typography>
                  <Controller
                    name="interests"
                    control={control}
                    render={({ field }) => (
                      <Autocomplete
                        {...field}
                        multiple
                        options={skillsList}
                        value={field.value || []}
                        onChange={(_, value) => field.onChange(value)}
                        renderTags={(value, getTagProps) =>
                          value.map((option, index) => (
                            <Chip
                              {...getTagProps({ index })}
                              label={option}
                              key={option}
                              sx={{
                                background: 'rgba(139, 92, 246, 0.1)',
                                color: '#8B5CF6',
                              }}
                            />
                          ))
                        }
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            placeholder="Search and select interests"
                            error={!!errors.interests}
                            helperText={errors.interests?.message}
                          />
                        )}
                      />
                    )}
                  />
                </>
              )}

              {/* Step 3: Confirm */}
              {activeStep === 2 && (
                <>
                  <Box
                    sx={{
                      p: 2,
                      backgroundColor: '#f9fafb',
                      borderRadius: 1,
                      border: '1px solid #e5e7eb',
                    }}
                  >
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                      Confirm Your Information
                    </Typography>
                    <Stack spacing={1}>
                      <Typography variant="body2">
                        <strong>Name:</strong> {allValues.firstName} {allValues.lastName}
                      </Typography>
                      <Typography variant="body2">
                        <strong>Username:</strong> {allValues.username}
                      </Typography>
                      <Typography variant="body2">
                        <strong>Email:</strong> {allValues.email}
                      </Typography>
                      <Typography variant="body2">
                        <strong>Skills:</strong> {allValues.skills?.join(', ')}
                      </Typography>
                      <Typography variant="body2">
                        <strong>Interests:</strong> {allValues.interests?.join(', ')}
                      </Typography>
                    </Stack>
                  </Box>

                  <FormControlLabel
                    control={<Checkbox {...register('acceptTerms')} />}
                    label={
                      <Typography variant="body2">
                        I agree to the{' '}
                        <Link
                          to="/terms"
                          style={{ color: '#0066FF', textDecoration: 'none' }}
                        >
                          Terms of Service
                        </Link>{' '}
                        and{' '}
                        <Link
                          to="/privacy"
                          style={{ color: '#0066FF', textDecoration: 'none' }}
                        >
                          Privacy Policy
                        </Link>
                      </Typography>
                    }
                  />
                  {errors.acceptTerms && (
                    <Typography variant="caption" color="error">
                      {errors.acceptTerms.message}
                    </Typography>
                  )}
                </>
              )}

              {/* Navigation Buttons */}
              <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
                <Button
                  onClick={handleBack}
                  disabled={activeStep === 0 || isLoading}
                  variant="outlined"
                  sx={{ flex: 1 }}
                >
                  Back
                </Button>

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  disabled={isLoading}
                  sx={{
                    background: 'linear-gradient(135deg, #0066FF 0%, #0052CC 100%)',
                    textTransform: 'none',
                    fontSize: '16px',
                    fontWeight: 600,
                    '&:hover': {
                      background: 'linear-gradient(135deg, #0052CC 0%, #003D99 100%)',
                    },
                  }}
                >
                  {isLoading ? (
                    <CircularProgress size={24} sx={{ color: 'white' }} />
                  ) : activeStep === steps.length - 1 ? (
                    'Create Account'
                  ) : (
                    'Next'
                  )}
                </Button>
              </Box>
            </Stack>
          </form>


        </Paper>
      </Box>
    </Container>
  );
}
