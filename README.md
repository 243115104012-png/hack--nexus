# HackNexus Frontend

An AI-powered hackathon management platform frontend built with React, TypeScript, and Material-UI.

## 🚀 Features

- **AI-Powered Team Matching**: Intelligent algorithms to suggest compatible team members
- **Real-time Collaboration**: WebSocket-based real-time features for teams and projects
- **Project Evaluation**: AI-driven project assessment and plagiarism detection
- **Mentorship System**: Connect with experienced mentors for guidance
- **Analytics Dashboard**: Comprehensive insights and performance metrics
- **Multi-phase Hackathon Support**: Registration, team formation, project submission, judging

## 🛠 Tech Stack

- **Frontend Framework**: React 18
- **Language**: TypeScript
- **UI Library**: Material-UI v5
- **State Management**: Redux Toolkit
- **HTTP Client**: Axios
- **Routing**: React Router v6
- **Charts**: Recharts
- **Forms**: React Hook Form + Zod
- **Real-time**: Socket.io-client
- **Build Tool**: Vite
- **Notifications**: React Hot Toast

## 📦 Prerequisites

- Node.js 16+ 
- npm or yarn
- Backend API running on `http://localhost:5000`

## ⚙️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd hacknexus-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Update `.env` with your configuration:
   ```env
   VITE_API_URL=http://localhost:5000
   VITE_GOOGLE_CLIENT_ID=your_google_client_id
   VITE_GITHUB_CLIENT_ID=your_github_client_id
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:3000`

## 📝 Available Scripts

### Development
```bash
npm run dev          # Start dev server with HMR
npm run dev:preview # Preview production build locally
```

### Building
```bash
npm run build        # Build for production
npm run preview      # Preview production build
```

### Code Quality
```bash
npm run type-check   # TypeScript type checking
npm run lint         # ESLint linting (if configured)
```

## 📁 Project Structure

```
hacknexus-frontend/
├── src/
│   ├── api/
│   │   └── client.ts          # Axios HTTP client with all endpoints
│   ├── components/
│   │   └── Navbar.tsx         # Navigation component
│   ├── hooks/
│   │   └── index.ts           # Custom React hooks
│   ├── pages/
│   │   ├── LoginPage.tsx      # Authentication pages
│   │   ├── RegisterPage.tsx
│   │   ├── DashboardPage.tsx  # Home page
│   │   ├── ComingSoonPage.tsx # Placeholder pages
│   │   └── NotFoundPage.tsx
│   ├── store/
│   │   ├── authSlice.ts       # Redux slices
│   │   ├── hackathonSlice.ts
│   │   ├── teamSlice.ts
│   │   └── index.ts
│   ├── types/
│   │   └── index.ts           # TypeScript interfaces
│   ├── utils/
│   │   └── helpers.ts         # Utility functions
│   ├── main.tsx               # Entry point
│   ├── index.css              # Global styles
│   └── App.tsx                # Root component
├── .env                       # Environment variables
├── .env.example              # Environment template
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🔌 API Integration

The application communicates with the HackNexus backend via the HTTP client at `src/api/client.ts`. The client includes the following service modules:

### Authentication
- `register()` - User registration
- `login()` - User login
- `verifyEmail()` - Email verification
- `refreshToken()` - Token refresh
- `oauthCallback()` - OAuth provider callback

### Users
- `getProfile()` - Get user profile
- `updateProfile()` - Update user details
- `addSkill()` - Add user skills
- `addInterest()` - Add user interests

### Hackathons
- `create()` - Create new hackathon
- `getAll()` - List all hackathons
- `getById()` - Get hackathon details
- `update()` - Update hackathon
- `register()` - Register for hackathon
- `cancelRegistration()` - Cancel registration
- `getAnalytics()` - Get hackathon analytics

### Teams
- `createTeam()` - Create a new team
- `getTeamSuggestions()` - AI-powered team matching
- `getTeamById()` - Get team details
- `inviteMember()` - Invite member to team
- `acceptInvite()` - Accept team invitation

### Projects
- `createProject()` - Create project
- `submitProject()` - Submit for evaluation
- `getProjectById()` - Get project details
- `getAIEvaluation()` - Get AI evaluation scores

### Judging
- `assignJudge()` - Assign judge to project
- `getJudgingQueue()` - Get projects to judge
- `evaluateProject()` - Submit evaluation

### Mentorship
- `createMentorProfile()` - Create mentor profile
- `getMentorSuggestions()` - AI mentor matching
- `assignMentor()` - Assign mentor
- `scheduleMentorSession()` - Schedule session

## 🎨 Theming

The application uses Material-UI with custom theming. Theme configuration is in `App.tsx`:

- **Primary Color**: `#0066FF` (Blue)
- **Secondary Color**: `#8B5CF6` (Purple)
- **Success**: `#10B981` (Green)
- **Warning**: `#F59E0B` (Amber)
- **Error**: `#EF4444` (Red)

## 🔐 Authentication Flow

1. User registers/logs in on `/login` or `/register`
2. Credentials sent to backend API
3. Backend returns JWT token
4. Token stored in Redux state and localStorage
5. Token automatically attached to all API requests via axios interceptor
6. If 401 response, user redirected to login

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Deploy to Docker
```bash
# Build image
docker build -t hacknexus-frontend .

# Run container
docker run -p 3000:80 hacknexus-frontend
```

## 📚 Documentation

For more information, see:
- [System Architecture](../01_SYSTEM_ARCHITECTURE.md)
- [API Endpoints](../03_API_ENDPOINTS.md)
- [UI/UX Specifications](../05_UI_UX_SPECIFICATIONS.md)
- [Implementation Guide](../07_IMPLEMENTATION_GUIDE.md)

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Make your changes
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🐛 Troubleshooting

### Issue: API not connecting
- Ensure backend is running on `http://localhost:5000`
- Check `.env` file has correct `VITE_API_URL`

### Issue: Port 3000 already in use
```bash
# Change Vite dev port in vite.config.ts
npm run dev -- --port 3001
```

### Issue: Module not found errors
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

### Issue: TypeScript errors
```bash
# Run type checking
npm run type-check

# Clear TypeScript cache
rm -rf dist .tsbuildinfo
```

## 📞 Support

For questions or issues, please:
1. Check existing issues/documentation
2. Create a new GitHub issue
3. Contact the development team

## 🎯 Next Steps

- [ ] Implement remaining page components
- [ ] Add unit and integration tests
- [ ] Set up CI/CD pipeline
- [ ] Performance optimization
- [ ] Accessibility audit and improvements
- [ ] Internationalization (i18n) support
- [ ] Dark mode theme
- [ ] Progressive Web App (PWA) features
