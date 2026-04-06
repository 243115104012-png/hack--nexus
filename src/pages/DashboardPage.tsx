import { useEffect, useState } from 'react';
import {
  Container,
  Grid,
  Paper,
  Box,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  Stack,
  CircularProgress,
  Chip,
  Avatar,
  AvatarGroup,
  LinearProgress,
} from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  People as PeopleIcon,
  CheckCircle as CheckCircleIcon,
  Star as StarIcon,
  Code as CodeIcon,
  Event as EventIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '@/hooks';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import toast from 'react-hot-toast';

// Mock data - replace with API calls
const mockAnalytics = {
  totalHackathons: 5,
  projectsSubmitted: 12,
  teamsFormed: 8,
  mentorshipHours: 24,
  engagementData: [
    { name: 'Week 1', engagement: 65, submissions: 4 },
    { name: 'Week 2', engagement: 78, submissions: 6 },
    { name: 'Week 3', engagement: 85, submissions: 8 },
    { name: 'Week 4', engagement: 88, submissions: 12 },
  ],
};

const mockUpcomingHackathons = [
  {
    id: 1,
    name: 'AI Innovation Summit 2024',
    date: '2024-03-15',
    participants: 245,
    status: 'upcoming',
    image: 'https://via.placeholder.com/300x200',
  },
  {
    id: 2,
    name: 'Web3 Builders Sprint',
    date: '2024-04-01',
    participants: 180,
    status: 'upcoming',
    image: 'https://via.placeholder.com/300x200',
  },
  {
    id: 3,
    name: 'Mobile App Challenge',
    date: '2024-04-20',
    participants: 120,
    status: 'upcoming',
    image: 'https://via.placeholder.com/300x200',
  },
];

const mockTeamSuggestions = [
  {
    id: 1,
    name: 'Tech Wizards',
    members: 3,
    skills: ['React', 'Node.js', 'MongoDB'],
    compatibility: 92,
    status: 'pending',
  },
  {
    id: 2,
    name: 'Data Alchemists',
    members: 4,
    skills: ['Python', 'ML', 'Data Science'],
    compatibility: 88,
    status: 'pending',
  },
];

const mockMentors = [
  {
    id: 1,
    name: 'Sarah Chen',
    expertise: 'Full Stack Development',
    availability: 'Available',
    rating: 4.9,
    image: 'https://i.pravatar.cc/150?img=1',
  },
  {
    id: 2,
    name: 'Alex Kumar',
    expertise: 'AI/ML',
    availability: 'Available',
    rating: 4.8,
    image: 'https://i.pravatar.cc/150?img=2',
  },
  {
    id: 3,
    name: 'Emma Rodriguez',
    expertise: 'Product Strategy',
    availability: 'Next Week',
    rating: 4.7,
    image: 'https://i.pravatar.cc/150?img=3',
  },
];

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user } = useAppSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Fetch analytics data
    // const fetchAnalytics = async () => {
    //   try {
    //     setLoading(true);
    //     const response = await apiClient.get('/hackathon/analytics');
    //     // Handle response
    //   } catch (err) {
    //     toast.error('Failed to load analytics');
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchAnalytics();
  }, []);

  const StatCard = ({ icon: Icon, label, value, trend }: any) => (
    <Card
      sx={{
        background: 'linear-gradient(135deg, #f5f7fa 0%, #f9fafb 100%)',
        border: '1px solid #e5e7eb',
      }}
    >
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
          <Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              {label}
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
              {value}
            </Typography>
            {trend && (
              <Stack direction="row" alignItems="center" gap={0.5}>
                <TrendingUpIcon sx={{ fontSize: '16px', color: '#10b981' }} />
                <Typography variant="caption" sx={{ color: '#10b981', fontWeight: 600 }}>
                  {trend}
                </Typography>
              </Stack>
            )}
          </Box>
          <Avatar sx={{ bgcolor: 'rgba(0, 102, 255, 0.1)', color: '#0066FF', width: 48, height: 48 }}>
            <Icon />
          </Avatar>
        </Stack>
      </CardContent>
    </Card>
  );

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Welcome Banner */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #0066FF 0%, #8B5CF6 100%)',
          color: 'white',
          p: 4,
          borderRadius: 2,
          mb: 4,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
            Welcome back, {user?.firstName}! 👋
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.9 }}>
            You're making great progress. Here's your hackathon journey at a glance.
          </Typography>
        </Box>
      </Box>

      {/* Stats Grid */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard icon={EventIcon} label="Hackathons" value={mockAnalytics.totalHackathons} trend="+2 this month" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={CodeIcon}
            label="Projects Submitted"
            value={mockAnalytics.projectsSubmitted}
            trend="+5 this month"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={PeopleIcon}
            label="Teams Formed"
            value={mockAnalytics.teamsFormed}
            trend="+3 this month"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={StarIcon}
            label="Mentorship Hours"
            value={`${mockAnalytics.mentorshipHours}h`}
            trend="+8h this month"
          />
        </Grid>
      </Grid>

      {/* Main Content Grid */}
      <Grid container spacing={3}>
        {/* Engagement Chart */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              Engagement Trends
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={mockAnalytics.engagementData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1f2937',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="engagement" stroke="#0066FF" strokeWidth={2} dot={{ fill: '#0066FF' }} />
                <Line type="monotone" dataKey="submissions" stroke="#8B5CF6" strokeWidth={2} dot={{ fill: '#8B5CF6' }} />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Quick Actions */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              Quick Actions
            </Typography>
            <Stack spacing={2}>
              <Button
                fullWidth
                variant="contained"
                sx={{
                  background: 'linear-gradient(135deg, #0066FF 0%, #0052CC 100%)',
                  textTransform: 'none',
                  fontWeight: 600,
                }}
                onClick={() => navigate('/hackathons')}
              >
                Explore Hackathons
              </Button>
              <Button
                fullWidth
                variant="outlined"
                sx={{
                  borderColor: '#0066FF',
                  color: '#0066FF',
                  textTransform: 'none',
                  fontWeight: 600,
                  '&:hover': {
                    backgroundColor: 'rgba(0, 102, 255, 0.05)',
                  },
                }}
                onClick={() => navigate('/hackathons/create')}
              >
                Create Team
              </Button>
              <Button
                fullWidth
                variant="outlined"
                sx={{
                  borderColor: '#8B5CF6',
                  color: '#8B5CF6',
                  textTransform: 'none',
                  fontWeight: 600,
                  '&:hover': {
                    backgroundColor: 'rgba(139, 92, 246, 0.05)',
                  },
                }}
                onClick={() => navigate('/mentorship')}
              >
                Find a Mentor
              </Button>
            </Stack>
          </Paper>
        </Grid>
      </Grid>

      {/* Upcoming Hackathons */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
          Upcoming Hackathons
        </Typography>
        <Grid container spacing={2}>
          {mockUpcomingHackathons.map((hackathon) => (
            <Grid item xs={12} md={4} key={hackathon.id}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 12px 24px rgba(0, 0, 0, 0.12)',
                  },
                }}
              >
                <Box
                  sx={{
                    height: 200,
                    background: 'linear-gradient(135deg, #0066FF 0%, #8B5CF6 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '48px',
                  }}
                >
                  🚀
                </Box>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                    {hackathon.name}
                  </Typography>
                  <Stack spacing={1}>
                    <Typography variant="body2" color="text.secondary">
                      📅 {new Date(hackathon.date).toLocaleDateString()}
                    </Typography>
                    <Stack direction="row" alignItems="center" gap={1}>
                      <PeopleIcon sx={{ fontSize: '16px', color: '#0066FF' }} />
                      <Typography variant="body2">{hackathon.participants} participants</Typography>
                    </Stack>
                  </Stack>
                </CardContent>
                <CardActions>
                  <Button
                    size="small"
                    sx={{ color: '#0066FF', fontWeight: 600 }}
                    onClick={() => navigate(`/hackathons/${hackathon.id}`)}
                  >
                    View Details →
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Recommended Mentors */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
          Recommended Mentors
        </Typography>
        <Grid container spacing={2}>
          {mockMentors.map((mentor) => (
            <Grid item xs={12} md={4} key={mentor.id}>
              <Card sx={{ p: 2 }}>
                <Stack spacing={2}>
                  <Stack direction="row" alignItems="center" spacing={2}>
                    <Avatar src={mentor.image} sx={{ width: 48, height: 48 }} />
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                        {mentor.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {mentor.expertise}
                      </Typography>
                    </Box>
                  </Stack>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Stack direction="row" alignItems="center" gap={0.5}>
                      <StarIcon sx={{ fontSize: '16px', color: '#f59e0b' }} />
                      <Typography variant="caption" sx={{ fontWeight: 600 }}>
                        {mentor.rating}
                      </Typography>
                    </Stack>
                    <Chip label={mentor.availability} size="small" variant="outlined" />
                  </Stack>
                  <Button
                    fullWidth
                    size="small"
                    variant="outlined"
                    sx={{
                      borderColor: '#0066FF',
                      color: '#0066FF',
                      textTransform: 'none',
                      fontWeight: 600,
                      '&:hover': {
                        backgroundColor: 'rgba(0, 102, 255, 0.05)',
                      },
                    }}
                  >
                    Connect
                  </Button>
                </Stack>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
}
