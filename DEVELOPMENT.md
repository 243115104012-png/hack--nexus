# Development Guide - HackNexus Frontend

This guide provides information for developers working on the HackNexus frontend application.

## 📚 Table of Contents

1. [Project Architecture](#project-architecture)
2. [Development Workflow](#development-workflow)
3. [Coding Standards](#coding-standards)
4. [Testing Strategy](#testing-strategy)
5. [Debugging](#debugging)
6. [Common Tasks](#common-tasks)
7. [Troubleshooting](#troubleshooting)

## 🏗️ Project Architecture

### Directory Structure

```
src/
├── api/              # HTTP client and API endpoints
├── components/       # Reusable UI components
├── hooks/           # Custom React hooks
├── pages/           # Page components (Route-level)
├── store/           # Redux state management
├── types/           # TypeScript interfaces
├── utils/           # Utility functions and helpers
├── main.tsx         # Application entry point
├── index.css        # Global styles
└── App.tsx          # Root component with routing
```

### State Management (Redux)

The app uses Redux Toolkit with three main slices:

#### `authSlice.ts`
- Manages user authentication state
- Stores: user data, JWT token, loading state, errors
- Actions: `loginStart`, `loginSuccess`, `loginFailure`, `logout`

#### `hackathonSlice.ts`
- Manages hackathon data
- Stores: current hackathon, hackathons list, loading state
- Actions: `fetchStart`, `fetchSuccess`, `setCurrentHackathon`

#### `teamSlice.ts`
- Manages team formation and management
- Stores: teams, team members, suggestions
- Actions: Team CRUD operations, suggestion handling

### API Client Architecture

The `src/api/client.ts` file exports a centralized HTTP client with organized service modules:

```typescript
// Usage example
import { apiClient } from '@/api/client'

const response = await apiClient.post('/auth/login', {
  email: 'user@example.com',
  password: 'password123'
})
```

**Features:**
- Automatic JWT token attachment to headers
- 401 error handling with login redirect
- Centralized error handling
- Request/response interceptors
- Timeout configuration

### Custom Hooks

Located in `src/hooks/index.ts`. Examples:

```typescript
// Redux hooks
const { user, isLoading } = useAuth()
const dispatch = useAppDispatch()

// Data fetching
const { data, loading, error } = useFetch('/api/endpoint')

// Form management
const { values, errors, handleSubmit } = useForm(initialState)

// Local storage sync
const [count, setCount] = useLocalStorage('count', 0)

// Debounced search
const debouncedSearch = useDebounce(searchTerm, 500)
```

## 🔄 Development Workflow

### 1. Feature Development

```bash
# Start dev server
npm run dev

# Make changes to components/pages
# Changes auto-reload via Vite HMR

# Type check (in another terminal)
npm run type-check
```

### 2. Adding a New Page

1. Create page component in `src/pages/`

```typescript
// src/pages/NewPage.tsx
import { Container, Typography } from '@mui/material'

export default function NewPage() {
  return (
    <Container>
      <Typography variant="h4">New Page</Typography>
    </Container>
  )
}
```

2. Add route to `src/App.tsx`

```typescript
<Route
  path="/new-page"
  element={
    <ProtectedRoute>
      <NewPage />
    </ProtectedRoute>
  }
/>
```

3. Add to navigation in `src/components/Navbar.tsx`

### 3. Adding a New Component

1. Create component in `src/components/`

```typescript
// src/components/MyComponent.tsx
import { Props } from '@/types'

interface MyComponentProps {
  title: string
  onAction: () => void
}

export default function MyComponent({ title, onAction }: MyComponentProps) {
  return (
    <div>
      <h2>{title}</h2>
      <button onClick={onAction}>Action</button>
    </div>
  )
}
```

2. Use in pages/components

```typescript
import MyComponent from '@/components/MyComponent'

<MyComponent title="Test" onAction={() => console.log('clicked')} />
```

### 4. Adding Redux State

1. Create new slice in `src/store/`

```typescript
// src/store/mySlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface MyState {
  data: any[]
  loading: boolean
}

const initialState: MyState = {
  data: [],
  loading: false,
}

export const mySlice = createSlice({
  name: 'my',
  initialState,
  reducers: {
    fetchStart: (state) => {
      state.loading = true
    },
    fetchSuccess: (state, action: PayloadAction<any[]>) => {
      state.data = action.payload
      state.loading = false
    },
  },
})

export const { fetchStart, fetchSuccess } = mySlice.actions
export default mySlice.reducer
```

2. Add to Redux store in `src/store/index.ts`

```typescript
import myReducer from './mySlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    hackathon: hackathonReducer,
    team: teamReducer,
    my: myReducer, // Add here
  },
})
```

3. Use in components

```typescript
import { useAppSelector, useAppDispatch } from '@/hooks'
import { fetchStart, fetchSuccess } from '@/store/mySlice'

function MyComponent() {
  const { data, loading } = useAppSelector((state) => state.my)
  const dispatch = useAppDispatch()

  dispatch(fetchStart())
  // ... fetch data
  dispatch(fetchSuccess(data))
}
```

## 📋 Coding Standards

### TypeScript

- Always define types for props, function parameters, and return values
- Use interfaces for object shapes
- Avoid `any` type unless absolutely necessary

```typescript
// ✅ Good
interface UserProfile {
  id: string
  email: string
  name: string
}

function getUser(id: string): Promise<UserProfile> {
  // implementation
}

// ❌ Bad
function getUser(id) {
  // implementation
}
```

### React Components

- Use functional components with hooks
- Keep components focused and small
- Props should be well-typed

```typescript
// ✅ Good
interface ButtonProps {
  label: string
  onClick: () => void
  disabled?: boolean
}

function Button({ label, onClick, disabled }: ButtonProps) {
  return (
    <button onClick={onClick} disabled={disabled}>
      {label}
    </button>
  )
}

// ❌ Bad
function Button(props) {
  return <button {...props}>{props.children}</button>
}
```

### Naming Conventions

- **Components**: PascalCase (e.g., `UserProfile.tsx`)
- **Files**: Match component name or use camelCase for utilities
- **Variables**: camelCase (e.g., `userCount`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `MAX_RETRIES`)
- **Interfaces**: PascalCase with optional `I` prefix (e.g., `UserData`)

### Import Organization

```typescript
// 1. External imports
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Box, Typography } from '@mui/material'

// 2. Project imports
import { apiClient } from '@/api/client'
import { useAppSelector } from '@/hooks'
import { User } from '@/types'

// 3. Component imports
import MyComponent from './MyComponent'
```

## 🧪 Testing Strategy

### Unit Tests

```typescript
// Example: buttons.test.tsx
import { render, screen } from '@testing-library/react'
import Button from '@/components/Button'

describe('Button Component', () => {
  it('renders with correct label', () => {
    render(<Button label="Click me" onClick={() => {}} />)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })

  it('calls onClick when clicked', () => {
    const onClick = jest.fn()
    render(<Button label="Click me" onClick={onClick} />)
    screen.getByText('Click me').click()
    expect(onClick).toHaveBeenCalled()
  })
})
```

### Integration Tests

```typescript
// Example: auth-flow.test.tsx
import { render, screen, fireEvent } from '@testing-library/react'
import { Provider } from 'react-redux'
import App from '@/App'
import { store } from '@/store'

describe('Login Flow', () => {
  it('logs in user successfully', async () => {
    render(
      <Provider store={store}>
        <App />
      </Provider>
    )

    fireEvent.change(screen.getByPlaceholderText(/email/i), {
      target: { value: 'test@example.com' },
    })
    // ... continue test
  })
})
```

### Running Tests

```bash
npm run test                 # Run all tests
npm run test:watch         # Run tests in watch mode
npm run test:coverage      # Generate coverage report
```

## 🐛 Debugging

### Browser DevTools

1. **Redux DevTools**: Install Redux DevTools browser extension
   - View action history
   - Time-travel debugging
   - State inspection

2. **React DevTools**: Install React DevTools browser extension
   - Component tree inspection
   - Props inspection
   - Performance profiling

### VS Code Debugging

Add to `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "chrome",
      "request": "launch",
      "name": "Launch Chrome",
      "url": "http://localhost:3000",
      "webRoot": "${workspaceFolder}/src",
      "sourceMapPathOverride": {
        "/src/*": "${webspaceRoot}/*"
      }
    }
  ]
}
```

### Console Logging

Use the provided `useDebug` hook for detailed logging:

```typescript
import { useDebug } from '@/hooks'

function MyComponent() {
  const debug = useDebug('MyComponent')

  debug('Component mounted')
  debug('User data:', userData)
}
```

## 🛠️ Common Tasks

### Connecting a Page to API

```typescript
import { useEffect, useState } from 'react'
import { apiClient } from '@/api/client'
import { useFetch } from '@/hooks'

function MyPage() {
  const { data, loading, error } = useFetch('/api/my-endpoint')

  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>

  return <div>{data && data.map((item) => <div key={item.id}>{item.name}</div>)}</div>
}
```

### Form Handling

```typescript
import { useForm } from '@/hooks'
import { validateEmail } from '@/utils/helpers'

function MyForm() {
  const { values, errors, handleChange, handleSubmit } = useForm({
    email: '',
    password: '',
  })

  const onSubmit = async (data) => {
    if (!validateEmail(data.email)) {
      throw new Error('Invalid email')
    }
    // Submit form
  }

  return (
    <form onSubmit={(e) => handleSubmit(e, onSubmit)}>
      <input
        name="email"
        value={values.email}
        onChange={handleChange}
        className={errors.email ? 'error' : ''}
      />
      <button type="submit">Submit</button>
    </form>
  )
}
```

### Handling Authentication

```typescript
import { useAppSelector, useAppDispatch } from '@/hooks'
import { logout } from '@/store/authSlice'

function ProfileMenu() {
  const { user } = useAppSelector((state) => state.auth)
  const dispatch = useAppDispatch()

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  return (
    <div>
      <p>Welcome, {user?.firstName}</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  )
}
```

## ⚠️ Troubleshooting

### Issue: Imports failing with path aliases

**Solution**: Verify `tsconfig.json` and `vite.config.ts` have matching path aliases:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"],
      "@components/*": ["src/components/*"],
      "@pages/*": ["src/pages/*"]
    }
  }
}
```

### Issue: Redux state not updating

**Solution**: Ensure you're dispatching actions correctly:

```typescript
// ✅ Correct
const dispatch = useAppDispatch()
dispatch(actionCreator(data))

// ❌ Wrong
state.value = newValue // Direct mutation
```

### Issue: Component not re-rendering

**Solution**: Check that you're using Redux selectors or useState hooks:

```typescript
// ✅ Correct - Will re-render when state changes
const value = useAppSelector((state) => state.auth.user)

// ❌ Wrong - Won't re-render
const value = store.getState().auth.user
```

### Issue: API calls not working

**Solution**: Check the axios interceptor and API URL:

```typescript
// Verify environment variables
console.log(import.meta.env.VITE_API_URL)

// Check browser network tab
// Check Redux DevTools for action status
```

## 📖 Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Material-UI Documentation](https://mui.com)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org)
- [React Router Documentation](https://reactrouter.com)
- [Vite Documentation](https://vitejs.dev)

## 💡 Best Practices

1. **Keep components small and focused**
   - Single responsibility principle
   - Easier to test and maintain

2. **Use TypeScript for safety**
   - Catch errors at compile time
   - Better IDE support

3. **Centralize API calls**
   - Single source of truth for backend communication
   - Easier to debug and modify

4. **Use Redux for shared state**
   - UI state belongs in React state
   - Application state belongs in Redux

5. **Write meaningful commit messages**
   - `feat: add user profile page`
   - `fix: correct login validation`
   - `refactor: optimize component rendering`

6. **Keep dependencies updated**
   - Security patches
   - Performance improvements
   - New features

## 📞 Support

For questions or issues:
1. Check this guide and README
2. Review code examples in existing components
3. Create GitHub issue
4. Contact development team
