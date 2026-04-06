import { Box, Container, Typography, Button, Paper, TextField, Stack, Chip, Autocomplete, Card, CardContent, Avatar, IconButton, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { Construction as ConstructionIcon, Add as AddIcon, Delete as DeleteIcon, PersonAdd as PersonAddIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

const skillsList = [
  'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'React', 'Vue', 'Angular',
  'Node.js', 'Django', 'FastAPI', 'MongoDB', 'PostgreSQL', 'AWS', 'Docker',
  'Kubernetes', 'Machine Learning', 'Data Science', 'UI/UX Design', 'Product Management'
];

const hackathonsList = [
  'AI Innovation Challenge 2024',
  'Web3 Hackathon',
  'Climate Tech Solutions',
  'FinTech Revolution',
  'Healthcare Innovation',
  'Education Technology Challenge'
];

interface Hackathon {
  id: string;
  name: string;
  date: string;
  time: string;
  location: string;
  description: string;
  participants: number;
  prizePool: string;
  status: 'registering' | 'in-progress' | 'concluded';
  tags: string[];
}

interface ProjectEvent {
  id: string;
  title: string;
  hackathon: string;
  deadline: string;
  description: string;
  status: 'open' | 'closing-soon' | 'closed';
  submissionCount: number;
}

interface MentorshipSession {
  id: string;
  mentorName: string;
  expertise: string[];
  date: string;
  time: string;
  duration: string;
  topic: string;
  available: boolean;
  participants: number;
}

const hackathonEvents: Hackathon[] = [
  {
    id: '1',
    name: 'AI Innovation Challenge 2024',
    date: 'April 20-22, 2024',
    time: '09:00 AM - 06:00 PM',
    location: 'San Francisco, CA',
    description: 'Build innovative AI solutions to real-world problems',
    participants: 245,
    prizePool: '$50,000',
    status: 'registering',
    tags: ['AI', 'Machine Learning', 'Innovation'],
  },
  {
    id: '2',
    name: 'Web3 Hackathon',
    date: 'May 5-7, 2024',
    time: '10:00 AM - 05:00 PM',
    location: 'New York, NY',
    description: 'Create decentralized applications on blockchain',
    participants: 189,
    prizePool: '$75,000',
    status: 'registering',
    tags: ['Web3', 'Blockchain', 'DeFi'],
  },
  {
    id: '3',
    name: 'Climate Tech Solutions',
    date: 'May 12-14, 2024',
    time: '08:30 AM - 04:30 PM',
    location: 'Seattle, WA',
    description: 'Develop solutions for climate change challenges',
    participants: 156,
    prizePool: '$40,000',
    status: 'registering',
    tags: ['Climate', 'SustainTech', 'Environment'],
  },
  {
    id: '4',
    name: 'FinTech Revolution',
    date: 'May 26-28, 2024',
    time: '09:00 AM - 06:00 PM',
    location: 'Boston, MA',
    description: 'Build the future of financial technology',
    participants: 312,
    prizePool: '$100,000',
    status: 'in-progress',
    tags: ['FinTech', 'Finance', 'Payment'],
  },
];

const projectEvents: ProjectEvent[] = [
  {
    id: '1',
    title: 'AI Innovation Challenge - Project Submission',
    hackathon: 'AI Innovation Challenge 2024',
    deadline: 'April 22, 2024 - 06:00 PM',
    description: 'Submit your AI project with documentation and demo video',
    status: 'open',
    submissionCount: 87,
  },
  {
    id: '2',
    title: 'Web3 Hackathon - Smart Contract Submission',
    hackathon: 'Web3 Hackathon',
    deadline: 'May 7, 2024 - 05:00 PM',
    description: 'Submit smart contracts and decentralized applications',
    status: 'open',
    submissionCount: 54,
  },
  {
    id: '3',
    title: 'Climate Tech Solutions - Prototype Demo',
    hackathon: 'Climate Tech Solutions',
    deadline: 'May 14, 2024 - 04:30 PM',
    description: 'Demonstrate your climate solution prototype',
    status: 'closing-soon',
    submissionCount: 42,
  },
];

const mentorshipSessions: MentorshipSession[] = [
  {
    id: '1',
    mentorName: 'Dr. Sarah Chen',
    expertise: ['Machine Learning', 'Data Science', 'Python'],
    date: 'April 15, 2024',
    time: '02:00 PM',
    duration: '45 minutes',
    topic: 'AI Model Optimization Techniques',
    available: true,
    participants: 3,
  },
  {
    id: '2',
    mentorName: 'Alex Rodriguez',
    expertise: ['Web3', 'Blockchain', 'Solidity'],
    date: 'April 16, 2024',
    time: '03:00 PM',
    duration: '1 hour',
    topic: 'Building Secure Smart Contracts',
    available: true,
    participants: 2,
  },
  {
    id: '3',
    mentorName: 'Emily Watson',
    expertise: ['UI/UX Design', 'Product Management', 'UX Research'],
    date: 'April 17, 2024',
    time: '01:00 PM',
    duration: '45 minutes',
    topic: 'User-Centered Design Principles',
    available: true,
    participants: 1,
  },
  {
    id: '4',
    mentorName: 'James Park',
    expertise: ['Full Stack Development', 'React', 'Node.js'],
    date: 'April 18, 2024',
    time: '04:00 PM',
    duration: '1 hour',
    topic: 'Scalable Web Architecture',
    available: false,
    participants: 5,
  },
];

const teamSchema = z.object({
  teamName: z.string().min(3, 'Team name must be at least 3 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  hackathon: z.string().min(1, 'Please select a hackathon'),
  skills: z.array(z.string()).min(1, 'Select at least one required skill'),
  maxMembers: z.number().min(2).max(5),
});

type TeamFormData = z.infer<typeof teamSchema>;

interface TeamMember {
  id: string;
  name: string;
  email: string;
  skills: string[];
  avatar?: string;
}

interface ComingSoonPageProps {
  title: string;
  description?: string;
}

export function ComingSoonPage({ title, description }: ComingSoonPageProps) {
  const navigate = useNavigate();

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
          textAlign: 'center',
        }}
      >
        <Paper
          elevation={3}
          sx={{
            p: 4,
            borderRadius: 2,
            textAlign: 'center',
          }}
        >
          <Box sx={{ fontSize: '60px', mb: 2 }}>🚀</Box>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
            {title}
          </Typography>
          {description && (
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              {description}
            </Typography>
          )}
          <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
            This feature is currently under development. Stay tuned!
          </Typography>
          <Button
            variant="contained"
            onClick={() => navigate('/')}
            sx={{
              background: 'linear-gradient(135deg, #0066FF 0%, #0052CC 100%)',
              textTransform: 'none',
            }}
          >
            Back to Explore
          </Button>
        </Paper>
      </Box>
    </Container>
  );
}

export function HackathonsPage() {
  const navigate = useNavigate();
  const [selectedHackathon, setSelectedHackathon] = useState<Hackathon | null>(null);

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              mb: 1,
              background: 'linear-gradient(135deg, #0066FF 0%, #8B5CF6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Explore Hackathons
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Browse and register for amazing hackathons from around the world
          </Typography>
        </Box>

        {/* Hackathon Events Grid */}
        <Stack spacing={3} sx={{ mb: 4 }}>
          {hackathonEvents.map((hackathon) => (
            <Card key={hackathon.id} sx={{ border: '1px solid #e5e7eb', transition: 'all 0.3s' }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: 2 }}>
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        {hackathon.name}
                      </Typography>
                      <Chip
                        label={hackathon.status}
                        size="small"
                        sx={{
                          backgroundColor: hackathon.status === 'registering' ? '#d1fae5' : hackathon.status === 'in-progress' ? '#fef3c7' : '#f3e8ff',
                          color: hackathon.status === 'registering' ? '#065f46' : hackathon.status === 'in-progress' ? '#92400e' : '#581c87',
                          textTransform: 'capitalize',
                        }}
                      />
                    </Box>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {hackathon.description}
                    </Typography>
                    <Stack direction="row" spacing={2} sx={{ mb: 2, flexWrap: 'wrap' }}>
                      <Typography variant="body2">
                        <strong>📅 {hackathon.date}</strong>
                      </Typography>
                      <Typography variant="body2">
                        <strong>🕐 {hackathon.time}</strong>
                      </Typography>
                      <Typography variant="body2">
                        <strong>📍 {hackathon.location}</strong>
                      </Typography>
                      <Typography variant="body2">
                        <strong>💰 {hackathon.prizePool}</strong>
                      </Typography>
                    </Stack>
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      {hackathon.tags.map((tag) => (
                        <Chip
                          key={tag}
                          label={tag}
                          size="small"
                          sx={{
                            background: 'rgba(0, 102, 255, 0.1)',
                            color: '#0066FF',
                          }}
                        />
                      ))}
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                      {hackathon.participants} participants
                    </Typography>
                    <Button
                      variant="contained"
                      onClick={() => setSelectedHackathon(hackathon)}
                      sx={{
                        background: 'linear-gradient(135deg, #0066FF 0%, #0052CC 100%)',
                        textTransform: 'none',
                      }}
                    >
                      View Details
                    </Button>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Stack>

        {/* Back Button */}
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Button
            variant="outlined"
            onClick={() => navigate('/')}
            sx={{
              textTransform: 'none',
              px: 4,
              py: 1.5,
            }}
          >
            Back to Explore
          </Button>
        </Box>
      </Box>

      {/* Detail Modal */}
      <Dialog open={!!selectedHackathon} onClose={() => setSelectedHackathon(null)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 600 }}>
          {selectedHackathon?.name}
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 2 }}>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>Description</Typography>
              <Typography variant="body2">{selectedHackathon?.description}</Typography>
            </Box>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>Date & Time</Typography>
              <Typography variant="body2">{selectedHackathon?.date} | {selectedHackathon?.time}</Typography>
            </Box>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>Prize Pool</Typography>
              <Typography variant="body2" sx={{ color: '#059669', fontWeight: 600 }}>{selectedHackathon?.prizePool}</Typography>
            </Box>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>Participants</Typography>
              <Typography variant="body2">{selectedHackathon?.participants} teams registered</Typography>
            </Box>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSelectedHackathon(null)}>Close</Button>
          <Button variant="contained" sx={{ background: 'linear-gradient(135deg, #0066FF 0%, #0052CC 100%)' }}>
            Register Now
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}

export function HackathonDetailPage() {
  return (
    <ComingSoonPage
      title="Hackathon Details"
      description="View detailed information about this hackathon and manage your participation."
    />
  );
}

export function TeamFormationPage() {
  const navigate = useNavigate();
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    {
      id: '1',
      name: 'You',
      email: 'you@example.com',
      skills: ['JavaScript', 'React'],
      avatar: undefined
    }
  ]);
  const [inviteDialogOpen, setInviteDialogOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    watch,
  } = useForm<TeamFormData>({
    resolver: zodResolver(teamSchema),
    defaultValues: {
      skills: [],
      maxMembers: 4,
    },
  });

  const watchedSkills = watch('skills');
  const watchedMaxMembers = watch('maxMembers');

  const onSubmit = (data: TeamFormData) => {
    console.log('Creating team:', data);
    // Mock team creation
    navigate('/');
  };

  const handleInviteMember = () => {
    if (inviteEmail && teamMembers.length < (watchedMaxMembers || 4)) {
      const newMember: TeamMember = {
        id: Date.now().toString(),
        name: inviteEmail.split('@')[0],
        email: inviteEmail,
        skills: [],
      };
      setTeamMembers([...teamMembers, newMember]);
      setInviteEmail('');
      setInviteDialogOpen(false);
    }
  };

  const handleRemoveMember = (memberId: string) => {
    if (memberId !== '1') { // Don't remove the current user
      setTeamMembers(teamMembers.filter(member => member.id !== memberId));
    }
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              mb: 1,
              background: 'linear-gradient(135deg, #0066FF 0%, #8B5CF6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Create Your Team
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Build your dream team and join exciting hackathons
          </Typography>
        </Box>

        <Stack spacing={4}>
          {/* Team Creation Form */}
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
              Team Information
            </Typography>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Stack spacing={3}>
                <TextField
                  fullWidth
                  label="Team Name"
                  placeholder="Enter your team name"
                  {...register('teamName')}
                  error={!!errors.teamName}
                  helperText={errors.teamName?.message}
                />

                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label="Team Description"
                  placeholder="Describe your team's mission and goals"
                  {...register('description')}
                  error={!!errors.description}
                  helperText={errors.description?.message}
                />

                <Controller
                  name="hackathon"
                  control={control}
                  render={({ field }) => (
                    <Autocomplete
                      {...field}
                      options={hackathonsList}
                      value={field.value || null}
                      onChange={(_, value) => field.onChange(value)}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Select Hackathon"
                          placeholder="Choose a hackathon to join"
                          error={!!errors.hackathon}
                          helperText={errors.hackathon?.message}
                        />
                      )}
                    />
                  )}
                />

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
                          label="Required Skills"
                          placeholder="Select skills your team needs"
                          error={!!errors.skills}
                          helperText={errors.skills?.message}
                        />
                      )}
                    />
                  )}
                />

                <TextField
                  type="number"
                  label="Maximum Team Members"
                  {...register('maxMembers', { valueAsNumber: true })}
                  error={!!errors.maxMembers}
                  helperText={errors.maxMembers?.message}
                  inputProps={{ min: 2, max: 5 }}
                />

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  sx={{
                    background: 'linear-gradient(135deg, #0066FF 0%, #0052CC 100%)',
                    textTransform: 'none',
                    fontSize: '16px',
                    fontWeight: 600,
                  }}
                >
                  Create Team
                </Button>
              </Stack>
            </form>
          </Paper>

          {/* Team Members */}
          <Paper sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Team Members ({teamMembers.length}/{watchedMaxMembers || 4})
              </Typography>
              <Button
                variant="outlined"
                startIcon={<PersonAddIcon />}
                onClick={() => setInviteDialogOpen(true)}
                disabled={teamMembers.length >= (watchedMaxMembers || 4)}
                sx={{ textTransform: 'none' }}
              >
                Invite Member
              </Button>
            </Box>

            <Stack spacing={2}>
              {teamMembers.map((member) => (
                <Card key={member.id} sx={{ border: '1px solid #e5e7eb' }}>
                  <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar sx={{ bgcolor: '#0066FF' }}>
                      {member.name.charAt(0).toUpperCase()}
                    </Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                        {member.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {member.email}
                      </Typography>
                      {member.skills.length > 0 && (
                        <Box sx={{ mt: 1 }}>
                          {member.skills.map((skill) => (
                            <Chip
                              key={skill}
                              label={skill}
                              size="small"
                              sx={{
                                mr: 0.5,
                                mb: 0.5,
                                background: 'rgba(139, 92, 246, 0.1)',
                                color: '#8B5CF6',
                              }}
                            />
                          ))}
                        </Box>
                      )}
                    </Box>
                    {member.id !== '1' && (
                      <IconButton
                        onClick={() => handleRemoveMember(member.id)}
                        sx={{ color: '#ef4444' }}
                      >
                        <DeleteIcon />
                      </IconButton>
                    )}
                  </CardContent>
                </Card>
              ))}
            </Stack>
          </Paper>

          {/* Back Button */}
          <Box sx={{ textAlign: 'center' }}>
            <Button
              variant="outlined"
              onClick={() => navigate('/')}
              sx={{
                textTransform: 'none',
                px: 4,
                py: 1.5,
              }}
            >
              Back to Explore
            </Button>
          </Box>
        </Stack>

        {/* Invite Dialog */}
        <Dialog open={inviteDialogOpen} onClose={() => setInviteDialogOpen(false)}>
          <DialogTitle>Invite Team Member</DialogTitle>
          <DialogContent>
            <TextField
              fullWidth
              label="Email Address"
              type="email"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              placeholder="Enter email address"
              sx={{ mt: 1 }}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setInviteDialogOpen(false)}>Cancel</Button>
            <Button
              onClick={handleInviteMember}
              variant="contained"
              disabled={!inviteEmail || teamMembers.length >= (watchedMaxMembers || 4)}
            >
              Send Invite
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Container>
  );
}

export function ProjectSubmissionPage() {
  const navigate = useNavigate();

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              mb: 1,
              background: 'linear-gradient(135deg, #0066FF 0%, #8B5CF6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Submit Project
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Submit your project and get real-time AI evaluation
          </Typography>
        </Box>

        {/* Project Submission Events */}
        <Stack spacing={3} sx={{ mb: 4 }}>
          {projectEvents.map((event) => (
            <Card key={event.id} sx={{ border: '1px solid #e5e7eb' }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: 2 }}>
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        {event.title}
                      </Typography>
                      <Chip
                        label={event.status}
                        size="small"
                        sx={{
                          backgroundColor: event.status === 'open' ? '#d1fae5' : '#fef3c7',
                          color: event.status === 'open' ? '#065f46' : '#92400e',
                          textTransform: 'capitalize',
                        }}
                      />
                    </Box>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      <strong>Hackathon:</strong> {event.hackathon}
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 2 }}>
                      {event.description}
                    </Typography>
                    <Stack direction="row" spacing={2}>
                      <Typography variant="body2">
                        <strong>⏰ Deadline:</strong> {event.deadline}
                      </Typography>
                      <Typography variant="body2">
                        <strong>📤 Submissions:</strong> {event.submissionCount}
                      </Typography>
                    </Stack>
                  </Box>
                  <Button
                    variant="contained"
                    sx={{
                      background: 'linear-gradient(135deg, #0066FF 0%, #0052CC 100%)',
                      textTransform: 'none',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    Submit Project
                  </Button>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Stack>

        {/* Back Button */}
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Button
            variant="outlined"
            onClick={() => navigate('/')}
            sx={{
              textTransform: 'none',
              px: 4,
              py: 1.5,
            }}
          >
            Back to Explore
          </Button>
        </Box>
      </Box>
    </Container>
  );
}

export function JudgingPage() {
  return (
    <ComingSoonPage
      title="Judging Dashboard"
      description="Review and evaluate projects with AI assistance."
    />
  );
}

export function MentorshipPage() {
  const navigate = useNavigate();
  const [bookedSessions, setBookedSessions] = useState<string[]>([]);

  const handleBookSession = (sessionId: string) => {
    if (!bookedSessions.includes(sessionId)) {
      setBookedSessions([...bookedSessions, sessionId]);
    }
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              mb: 1,
              background: 'linear-gradient(135deg, #0066FF 0%, #8B5CF6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Mentorship Sessions
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Connect with mentors and get guidance on your projects
          </Typography>
        </Box>

        {/* Mentorship Sessions Grid */}
        <Stack spacing={3} sx={{ mb: 4 }}>
          {mentorshipSessions.map((session) => (
            <Card key={session.id} sx={{ border: '1px solid #e5e7eb', backgroundColor: session.available ? '#ffffff' : '#f9fafb' }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: 2 }}>
                  <Box sx={{ display: 'flex', gap: 2, flex: 1 }}>
                    <Avatar sx={{ bgcolor: '#8B5CF6', width: 56, height: 56 }}>
                      {session.mentorName.charAt(0)}
                    </Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                        {session.mentorName}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                        {session.topic}
                      </Typography>
                      <Stack direction="row" spacing={1} sx={{ mb: 1, flexWrap: 'wrap' }}>
                        {session.expertise.map((exp) => (
                          <Chip
                            key={exp}
                            label={exp}
                            size="small"
                            sx={{
                              background: 'rgba(139, 92, 246, 0.1)',
                              color: '#8B5CF6',
                            }}
                          />
                        ))}
                      </Stack>
                      <Stack direction="row" spacing={2}>
                        <Typography variant="body2" sx={{ color: '#0066FF', fontWeight: 500 }}>
                          📅 {session.date}
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#0066FF', fontWeight: 500 }}>
                          🕐 {session.time}
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#0066FF', fontWeight: 500 }}>
                          ⏱️ {session.duration}
                        </Typography>
                      </Stack>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                      {session.participants} participants
                    </Typography>
                    <Button
                      variant="contained"
                      onClick={() => handleBookSession(session.id)}
                      disabled={!session.available || bookedSessions.includes(session.id)}
                      sx={{
                        background: bookedSessions.includes(session.id) ? '#e5e7eb' : 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)',
                        textTransform: 'none',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {bookedSessions.includes(session.id) ? 'Booked' : 'Book Session'}
                    </Button>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Stack>

        {/* Back Button */}
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Button
            variant="outlined"
            onClick={() => navigate('/')}
            sx={{
              textTransform: 'none',
              px: 4,
              py: 1.5,
            }}
          >
            Back to Explore
          </Button>
        </Box>
      </Box>
    </Container>
  );
}

export function AnalyticsPage() {
  return (
    <ComingSoonPage
      title="Analytics"
      description="View comprehensive analytics and performance metrics."
    />
  );
}
