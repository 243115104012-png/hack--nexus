# Quick Start Guide - HackNexus Frontend

Get up and running with HackNexus in 5 minutes!

## Prerequisites

- **Node.js**: v16 or higher ([Download](https://nodejs.org/))
- **npm**: v7 or higher (included with Node.js)
- **Backend API**: Running on `http://localhost:5000`

Verify your setup:
```bash
node --version   # Should be v16+
npm --version    # Should be v7+
```

## 🚀 Installation (1 minute)

### 1. Clone or navigate to project

```bash
cd hacknexus-frontend
```

### 2. Install dependencies

```bash
npm install
```

This will install all required packages listed in `package.json`.

## 🎯 Running the App (2 minutes)

### Development Mode

```bash
npm run dev
```

Your app will be available at: http://localhost:3000

The app automatically reloads when you save files (Hot Module Replacement enabled).

### Production Build

```bash
npm run build
npm run preview
```

## 📝 Key Files to Know

| File | Purpose |
|------|---------|
| `.env` | Environment variables (API URL, OAuth credentials) |
| `src/App.tsx` | Main app component with routing |
| `src/pages/` | Page components (LoginPage, DashboardPage, etc.) |
| `src/components/Navbar.tsx` | Navigation component |
| `src/api/client.ts` | HTTP client for API calls |
| `src/store/` | Redux state management |
| `package.json` | Project dependencies |

## 🔑 Environment Setup (1 minute)

### 1. Create `.env` file

```bash
cp .env.example .env
```

### 2. Configure it

```env
# Backend API
VITE_API_URL=http://localhost:5000

# OAuth (optional - for social login)
VITE_GOOGLE_CLIENT_ID=your_google_client_id
VITE_GITHUB_CLIENT_ID=your_github_client_id
```

## 🧭 First Steps

### 1. Start the dev server
```bash
npm run dev
```

### 2. Open browser
Navigate to: http://localhost:3000

### 3. See the login page
You should see the HackNexus login page!

### 4. Test with dummy credentials
- Email: `test@example.com`
- Password: `password123`

(Note: These are mock credentials - actual authentication depends on backend)

## ✨ Available Pages

Currently implemented pages:

- **Login** (`/login`) - Authentication page
- **Register** (`/register`) - Registration with skill selection
- **Dashboard** (`/`) - Home page with analytics and recommendations
- **Coming Soon** - Other pages are placeholders

Additional routes (auto-generated placeholders):
- `/hackathons` - Browse hackathons
- `/hackathons/:id` - Hackathon details
- `/teams` - Team formation
- `/projects/submit` - Project submission
- `/judging` - Judging dashboard
- `/mentorship` - Mentorship system
- `/analytics` - Analytics dashboard

## 🛠️ Common Commands

```bash
# Development
npm run dev              # Start dev server
npm run dev:preview     # Preview production build

# Building
npm run build           # Create production build
npm run preview         # Preview production build locally

# Code Quality
npm run type-check      # Check TypeScript types

# Format Code (if configured)
npm run format          # Format code with Prettier
npm run lint            # Check code with ESLint
```

## 📊 Project Structure

```
hacknexus-frontend/
├── src/
│   ├── api/client.ts           # API client
│   ├── components/Navbar.tsx   # Navigation
│   ├── hooks/index.ts          # Custom hooks
│   ├── pages/                  # Page components
│   ├── store/                  # Redux slices
│   ├── types/index.ts          # TypeScript types
│   ├── utils/helpers.ts        # Utilities
│   ├── App.tsx                 # Main app
│   └── main.tsx                # Entry point
├── .env                        # Environment variables
├── package.json                # Dependencies
├── tsconfig.json               # TypeScript config
├── vite.config.ts              # Build config
└── index.html                  # HTML entry point
```

## 🔐 Authentication Flow

1. User navigates to `/login`
2. Enters email and password
3. Clicks "Sign In"
4. API validates credentials
5. Backend returns JWT token
6. Token stored in Redux + localStorage
7. User redirected to dashboard
8. Token automatically included in all API requests

## 🐛 If Something Doesn't Work

### Issue: Port 3000 already in use
```bash
npm run dev -- --port 3001
```

### Issue: Module not found
```bash
rm -rf node_modules
npm install
```

### Issue: API not connecting
- Check that backend is running on `http://localhost:5000`
- Check `.env` file has correct `VITE_API_URL`
- Check browser console for errors

### Issue: TypeScript errors
```bash
npm run type-check
```

## 📚 Next Steps

1. **Explore the code**: Open `src/App.tsx` and follow the structure
2. **Check existing pages**: Look at `LoginPage.tsx`, `DashboardPage.tsx` for examples
3. **Read DEVELOPMENT.md**: Detailed guide for contributing
4. **Create a new page**: Follow the pattern in existing pages

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Material-UI Components](https://mui.com/material-ui/react-autocomplete/)
- [Redux Toolkit Guide](https://redux-toolkit.js.org/introduction/getting-started)
- [Vite Guide](https://vitejs.dev/guide/)

## 🚀 Ready to Build?

Check out the [DEVELOPMENT.md](./DEVELOPMENT.md) guide for:
- How to add new pages
- State management patterns
- Component best practices
- Testing strategies
- Debugging tips

## 🆘 Still Having Issues?

1. Check the [Troubleshooting section in README.md](./README.md#-troubleshooting)
2. Look for similar issues in GitHub Issues
3. Create a new issue with details about your problem
4. Contact the development team

## 🎉 You're All Set!

You now have a fully functional HackNexus frontend development environment running locally. Start exploring and building amazing features!

**Happy coding! 🚀**
