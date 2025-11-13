# Quick Start Guide

Get the app running locally in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- MongoDB Atlas account (free)

## Step 1: Clone and Install

```bash
# Clone the repository
git clone <your-repo-url>
cd <repo-name>

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

## Step 2: Configure Backend

1. Create `backend/.env` file:
```bash
cd backend
cp .env.example .env
```

2. Edit `backend/.env` and add your MongoDB URI:
```
MONGODB_URI=mongodb+srv://yashamanmeena1:28CGXOYIv5auk9hw@ahoum.swqlg50.mongodb.net/roleauth
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PORT=5001
NODE_ENV=development
```

## Step 3: Configure Frontend

1. Create `frontend/.env.local` file:
```bash
cd frontend
cp .env.example .env.local
```

2. Content should be:
```
NEXT_PUBLIC_API_URL=http://localhost:5001
```

## Step 4: Start the Servers

Open two terminal windows:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
You should see: "Connected to MongoDB" and "Server running on port 5001"

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
You should see: "Ready in X.Xs" and "Local: http://localhost:3000"

## Step 5: Test the App

1. Open http://localhost:3000 in your browser
2. Click "Sign up"
3. Fill in the form:
   - Name: John Doe
   - Email: john@example.com
   - Password: password123
   - Role: Admin
4. Click "Sign up"
5. You'll be redirected to the dashboard
6. You should see: "Welcome, John Doe (Admin)"

## Test User vs Admin

1. Logout from the dashboard
2. Create another account with Role: "User"
3. Login and see the difference in the dashboard

## API Endpoints

Test the API directly:

```bash
# Health check
curl http://localhost:5001/

# Signup
curl -X POST http://localhost:5001/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "role": "User"
  }'

# Login
curl -X POST http://localhost:5001/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'

# Get current user (replace TOKEN with actual token from login)
curl http://localhost:5001/auth/me \
  -H "Authorization: Bearer TOKEN"
```

## Troubleshooting

**Port 5001 already in use:**
- Change PORT in `backend/.env` to another port (e.g., 5002)
- Update `NEXT_PUBLIC_API_URL` in `frontend/.env.local` accordingly

**MongoDB connection error:**
- Check your MongoDB URI is correct
- Ensure your IP is whitelisted in MongoDB Atlas
- Verify database user credentials

**Frontend can't connect to backend:**
- Ensure backend is running on port 5001
- Check `NEXT_PUBLIC_API_URL` in `frontend/.env.local`
- Restart frontend after changing environment variables

**Module not found errors:**
- Run `npm install` in the respective directory
- Delete `node_modules` and `package-lock.json`, then reinstall

## Next Steps

- Read [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment instructions
- Customize the UI in `frontend/src/app`
- Add more API endpoints in `backend/routes`
- Implement additional features (CRUD, pagination, etc.)

## Project Structure

```
.
├── backend/
│   ├── middleware/      # Auth middleware
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── server.js        # Express server
│   └── .env             # Environment variables
├── frontend/
│   └── src/
│       ├── app/         # Next.js pages
│       │   ├── login/
│       │   ├── signup/
│       │   └── dashboard/
│       └── lib/         # API client
└── README.md
```

Happy coding! 🚀
