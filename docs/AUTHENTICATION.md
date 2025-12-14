# Authentication & Security Implementation

## Overview

Complete authentication system implemented using NextAuth.js v4 with credentials provider, protected routes, and role-based access control.

## Features

✅ **NextAuth.js Integration**
- JWT-based session management
- Credentials authentication provider
- 30-day session duration
- Secure token handling

✅ **Protected Routes**
- Middleware-based route protection
- Automatic redirects for unauthenticated users
- Callback URL support for post-login navigation

✅ **Authentication Pages**
- Sign in page (`/auth/signin`)
- Sign up page (`/auth/signup`)
- Error page (`/auth/error`)
- Beautiful, responsive UI with demo account information

✅ **Role-Based Access Control**
- Three user roles: `admin`, `farmer`, `viewer`
- Helper functions for role checking
- Protected route component with role requirements

✅ **Session Management**
- Server-side session helpers
- Client-side session hooks
- User profile display in app layout
- Logout functionality

## File Structure

```
app/
├── api/
│   └── auth/
│       ├── [...nextauth]/
│       │   └── route.ts          # NextAuth API route
│       └── signup/
│           └── route.ts          # User registration endpoint
├── auth/
│   ├── signin/
│   │   └── page.tsx              # Sign in page
│   ├── signup/
│   │   └── page.tsx              # Sign up page
│   └── error/
│       └── page.tsx              # Auth error page
lib/
├── auth.ts                       # Mock user database & auth utilities
├── auth-config.ts                # NextAuth configuration
└── auth-helpers.ts               # Server-side auth helpers
components/
├── auth/
│   └── ProtectedRoute.tsx        # Route protection component
└── providers/
    └── AuthProvider.tsx           # Session provider wrapper
middleware.ts                     # Route protection middleware
types/
└── next-auth.d.ts                # NextAuth type definitions
```

## Setup

### 1. Environment Variables

Create a `.env.local` file (or use `.env.example` as a template):

```bash
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here-change-in-production
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

**Important**: Generate a secure `NEXTAUTH_SECRET` for production:
```bash
openssl rand -base64 32
```

### 2. Demo Accounts

The system includes three pre-configured demo accounts:

- **Farmer**: `demo@digikraal.com` / `demo123`
- **Admin**: `admin@digikraal.com` / `admin123`
- **Viewer**: `viewer@digikraal.com` / `viewer123`

## Usage

### Protecting Routes

#### Using Middleware (Automatic)
All routes under `/app/*` are automatically protected by middleware. Unauthenticated users are redirected to `/auth/signin`.

#### Using ProtectedRoute Component
```tsx
import { ProtectedRoute } from "@/components/auth/ProtectedRoute"

export default function AdminPage() {
  return (
    <ProtectedRoute requiredRole="admin">
      <div>Admin content</div>
    </ProtectedRoute>
  )
}
```

#### Using Server-Side Helpers
```tsx
import { getCurrentUser, requireAuth } from "@/lib/auth-helpers"

export default async function Page() {
  const user = await getCurrentUser()
  // or
  const user = await requireAuth() // throws if not authenticated
}
```

### Client-Side Session Access

```tsx
"use client"
import { useSession } from "next-auth/react"

export default function Component() {
  const { data: session, status } = useSession()
  
  if (status === "loading") return <div>Loading...</div>
  if (status === "unauthenticated") return <div>Not signed in</div>
  
  return <div>Signed in as {session?.user?.email}</div>
}
```

### Role Checking

```tsx
import { isAdmin, canManageLivestock } from "@/lib/auth-helpers"

const user = await getCurrentUser()

if (isAdmin(user)) {
  // Admin-only code
}

if (canManageLivestock(user)) {
  // Admin or farmer code
}
```

### Sign Out

```tsx
"use client"
import { signOut } from "next-auth/react"

function LogoutButton() {
  return (
    <button onClick={() => signOut({ callbackUrl: "/auth/signin" })}>
      Sign Out
    </button>
  )
}
```

## API Endpoints

### POST `/api/auth/signup`
Create a new user account.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Account created successfully",
  "user": {
    "id": "user-4",
    "email": "john@example.com",
    "name": "John Doe"
  }
}
```

### GET/POST `/api/auth/[...nextauth]`
NextAuth.js API route handler. Handles all authentication operations (sign in, sign out, session, etc.).

## Security Features

- ✅ JWT-based sessions (no server-side session storage needed)
- ✅ Password validation (minimum 6 characters)
- ✅ Secure token storage
- ✅ CSRF protection (built into NextAuth)
- ✅ Automatic session expiration (30 days)
- ✅ Protected API routes via middleware
- ✅ Role-based access control

## Production Considerations

1. **Replace Mock Database**: The current implementation uses an in-memory mock database (`lib/auth.ts`). Replace with a real database (PostgreSQL, MongoDB, etc.).

2. **Hash Passwords**: Currently passwords are stored in plain text. Use `bcrypt` or similar:
   ```typescript
   import bcrypt from "bcryptjs"
   const hashedPassword = await bcrypt.hash(password, 10)
   ```

3. **Environment Variables**: Never commit `.env.local` to version control. Use secure secret management in production.

4. **Rate Limiting**: Add rate limiting to sign-in and sign-up endpoints to prevent brute force attacks.

5. **Email Verification**: Add email verification for new sign-ups.

6. **Password Reset**: Implement password reset functionality.

7. **Two-Factor Authentication**: Consider adding 2FA for enhanced security.

## Testing

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Navigate to `/app` - you should be redirected to `/auth/signin`

3. Sign in with a demo account

4. You should be redirected back to `/app` and see the dashboard

5. Try accessing `/app` while signed out - should redirect to sign in

6. Test role-based access by signing in with different accounts

## Troubleshooting

### "NEXTAUTH_SECRET is not set"
- Make sure `.env.local` exists with `NEXTAUTH_SECRET` set
- Restart the development server after adding environment variables

### "Cannot read property 'user' of undefined"
- Make sure `SessionProvider` wraps your app in the root layout
- Check that `useSession` is only used in client components

### Redirect loops
- Check middleware configuration
- Ensure callback URLs are correct
- Verify route paths match middleware matcher

## Next Steps

- [ ] Add password reset functionality
- [ ] Implement email verification
- [ ] Add OAuth providers (Google, GitHub, etc.)
- [ ] Replace mock database with real database
- [ ] Add rate limiting
- [ ] Implement 2FA
- [ ] Add audit logging for security events


