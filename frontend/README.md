# Frontend Application

Next.js 14 application with TypeScript and TailwindCSS.

## Pages

### / (Home)
- Redirects to `/dashboard` if logged in
- Redirects to `/login` if not logged in

### /signup
- User registration form
- Fields: name, email, password, role
- Form validation with react-hook-form
- Redirects to dashboard on success

### /login
- User login form
- Fields: email, password
- Form validation with react-hook-form
- Redirects to dashboard on success

### /dashboard (Protected)
- Shows user information
- Displays role-specific content
- Logout functionality
- Requires authentication

## Components Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page (redirect logic)
│   ├── globals.css         # Global styles
│   ├── login/
│   │   └── page.tsx        # Login page
│   ├── signup/
│   │   └── page.tsx        # Signup page
│   └── dashboard/
│       └── page.tsx        # Dashboard page
└── lib/
    └── api.ts              # API client with axios
```

## API Integration

The app uses axios for API calls. All API functions are in `src/lib/api.ts`:

```typescript
import { authAPI } from '@/lib/api'

// Signup
const response = await authAPI.signup({
  name: 'John',
  email: 'john@example.com',
  password: 'password123',
  role: 'User'
})

// Login
const response = await authAPI.login({
  email: 'john@example.com',
  password: 'password123'
})

// Get current user
const response = await authAPI.getMe()
```

## Authentication Flow

1. User signs up or logs in
2. JWT token is stored in localStorage
3. Token is automatically added to all API requests
4. Protected routes check for token and redirect if missing
5. Logout removes token from localStorage

## Styling

- TailwindCSS for utility-first styling
- Responsive design
- Clean, modern UI
- Form validation feedback
- Loading states
- Error messages

## Environment Variables

```
NEXT_PUBLIC_API_URL=http://localhost:5001
```

Note: Must start with `NEXT_PUBLIC_` to be accessible in browser.

## Development

```bash
npm install
npm run dev    # Start dev server
npm run build  # Build for production
npm start      # Start production server
```

## Form Validation

Using react-hook-form for form handling:

- Email format validation
- Password minimum length (6 characters)
- Required field validation
- Real-time error messages

## Protected Routes

Dashboard page checks authentication on mount:
1. Reads token from localStorage
2. Calls `/auth/me` endpoint
3. If valid, displays user info
4. If invalid, redirects to login

## Customization

### Change Colors
Edit `tailwind.config.ts` to customize the color scheme.

### Add New Pages
1. Create folder in `src/app/`
2. Add `page.tsx` file
3. Export default component

### Modify API URL
Update `NEXT_PUBLIC_API_URL` in `.env.local`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Server-side rendering with Next.js
- Automatic code splitting
- Optimized production builds
- Fast page transitions
