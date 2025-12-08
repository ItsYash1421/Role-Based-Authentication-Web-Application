# 🚀 Role-Based Authentication Web Application

A modern, full-stack web application featuring role-based authentication, CRUD operations, and advanced filtering capabilities. Built with Next.js, Express, and MongoDB.

[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![Express](https://img.shields.io/badge/Express-4.18-green)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green)](https://www.mongodb.com/)

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [API Documentation](#api-documentation)
- [Deployment](#deployment)


## 🎯 Overview

This application demonstrates a complete full-stack implementation with:
- **Secure Authentication**: JWT-based auth with bcrypt password hashing
- **Role-Based Access Control**: Separate User and Admin dashboards
- **CRUD Operations**: Full create, read, update, delete functionality
- **Advanced Filtering**: Search, filter, and paginate through items
- **Modern UI/UX**: Responsive design with TailwindCSS

Perfect for learning full-stack development or as a starter template for your next project!

## ✨ Features

### 🔐 Authentication & Authorization
- User signup with role selection (User/Admin)
- Secure login with JWT tokens (7-day expiration)
- Password hashing with bcrypt (10 rounds)
- Protected routes with authentication middleware
- Role-based access control

### 📊 User Dashboard
- **Personal Statistics**: View total, pending, in-progress, and completed items
- **Item Management**: Create, edit, and delete your own items
- **Advanced Search**: Real-time search by title and description
- **Smart Filtering**: Filter by category, status, and priority
- **Pagination**: Navigate through items with ease (10 per page)

### 👑 Admin Dashboard
- **System Overview**: Total users and items statistics
- **Global View**: See all users' items in one place
- **Analytics**: Items breakdown by status and category
- **Recent Activity**: Monitor the latest 5 items created
- **Admin Actions**: Delete any item across the system
- **Distinct UI**: Purple-themed interface for admin users

### 🎨 UI/UX Features
- Fully responsive design (mobile, tablet, desktop)
- Color-coded badges for status and priority
- Loading states and error handling
- Form validation with real-time feedback
- Smooth transitions and hover effects
- Clean, modern interface

## 🛠 Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Forms**: React Hook Form
- **HTTP Client**: Axios
- **Deployment**: Vercel

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **Security**: bcrypt, CORS
- **Deployment**: Render/Railway/Vercel

## 📁 Project Structure

```
role-based-auth-app/
├── backend/                    # Express API server
│   ├── middleware/
│   │   └── auth.js            # JWT authentication middleware
│   ├── models/
│   │   ├── User.js            # User schema
│   │   └── Item.js            # Item schema
│   ├── routes/
│   │   ├── auth.js            # Authentication routes
│   │   └── items.js           # Items CRUD routes
│   ├── server.js              # Express server setup
│   ├── package.json
│   └── .env.example
│
├── frontend/                   # Next.js application
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx       # Home/redirect page
│   │   │   ├── login/         # Login page
│   │   │   ├── signup/        # Signup page
│   │   │   └── dashboard/     # Dashboard page
│   │   ├── components/
│   │   │   ├── UserDashboard.tsx
│   │   │   ├── AdminDashboard.tsx
│   │   │   ├── ItemsTable.tsx
│   │   │   └── ItemModal.tsx
│   │   └── lib/
│   │       └── api.ts         # API client
│   ├── package.json
│   └── .env.example
│
├── README.md                   # This file
├── QUICKSTART.md              # Quick setup guide
├── DEPLOYMENT.md              # Deployment instructions
├── API_TESTING.md             # API testing guide
├── FEATURES.md                # Detailed features list
└── CORS_SETUP.md              # CORS configuration guide
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- MongoDB Atlas account (free tier)
- Git

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd role-based-auth-app
```

### 2. Backend Setup
```bash
cd backend
npm install

# Create .env file
cp .env.example .env

# Edit .env and add your MongoDB URI
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/roleauth
# JWT_SECRET=your_super_secret_key
# PORT=5001

# Start backend server
npm run dev
```

Backend will run on http://localhost:5001

### 3. Frontend Setup
```bash
cd frontend
npm install

# Create .env.local file
cp .env.example .env.local

# Edit .env.local
# NEXT_PUBLIC_API_URL=http://localhost:5001

# Start frontend server
npm run dev
```

Frontend will run on http://localhost:3000

### 4. Test the Application

1. Open http://localhost:3000
2. Click "Sign up"
3. Create an account with role "Admin"
4. Login and explore the admin dashboard
5. Logout and create another account with role "User"
6. Compare the different dashboards!

📖 **For detailed setup instructions, see [QUICKSTART.md](./QUICKSTART.md)**

## 📚 API Documentation

### Authentication Endpoints

#### POST /auth/signup
Register a new user.
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "User"
}
```

#### POST /auth/login
Login user.
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

#### GET /auth/me
Get current user info (requires authentication).

### Items Endpoints (User)

#### GET /items
Get user's items with pagination and filters.

**Query Parameters:**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `search` - Search term
- `category` - Filter by category
- `status` - Filter by status
- `priority` - Filter by priority

#### POST /items
Create a new item.
```json
{
  "title": "Complete project",
  "description": "Finish the documentation",
  "category": "Work",
  "status": "In Progress",
  "priority": "High"
}
```

#### PUT /items/:id
Update an item.

#### DELETE /items/:id
Delete an item.

#### GET /items/stats/summary
Get user statistics.

### Items Endpoints (Admin)

#### GET /items/admin/all
Get all users' items (admin only).

#### DELETE /items/admin/:id
Delete any item (admin only).

#### GET /items/admin/stats/summary
Get system-wide statistics (admin only).

📖 **For complete API documentation, see [API_TESTING.md](./API_TESTING.md)**

## 🌐 Deployment

### Quick Deploy Steps

1. **Deploy Backend** (Render/Railway)
   - Connect GitHub repository
   - Set environment variables
   - Deploy

2. **Deploy Frontend** (Vercel)
   - Connect GitHub repository
   - Set `NEXT_PUBLIC_API_URL` to backend URL
   - Deploy

3. **Test**
   - Visit your frontend URL
   - Create an account and test features

📖 **For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)**

### Environment Variables

**Backend (.env)**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/roleauth
JWT_SECRET=your_random_secret_key
PORT=5001
NODE_ENV=production
```

**Frontend (.env.local)**
```env
NEXT_PUBLIC_API_URL=https://your-backend-url.onrender.com
```

**Note:** CORS is pre-configured to accept all origins - no additional setup needed!

## 📸 Screenshots

### User Dashboard
- Clean interface with personal statistics
- Create and manage your own items
- Search and filter functionality

### Admin Dashboard
- System-wide overview
- View all users' items
- Advanced analytics and charts
- Purple-themed admin interface

## 🎓 Learning Resources

This project demonstrates:
- ✅ Full-stack JavaScript/TypeScript development
- ✅ RESTful API design
- ✅ JWT authentication implementation
- ✅ MongoDB database design
- ✅ React hooks and state management
- ✅ Form handling and validation
- ✅ Responsive web design
- ✅ Deployment to cloud platforms

## 📝 Additional Documentation

- [QUICKSTART.md](./QUICKSTART.md) - Quick setup guide
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Deployment instructions
- [API_TESTING.md](./API_TESTING.md) - API testing with curl
- [FEATURES.md](./FEATURES.md) - Complete features list (150+)
- [CORS_SETUP.md](./CORS_SETUP.md) - CORS configuration
- [backend/README.md](./backend/README.md) - Backend documentation
- [frontend/README.md](./frontend/README.md) - Frontend documentation

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## Acknowledgments

Built with modern web technologies:
- Next.js team for the amazing framework
- Vercel for hosting
- MongoDB for the database

DONE