# Backend API

Express.js REST API with JWT authentication and MongoDB.

## API Endpoints

### Authentication

#### POST /auth/signup
Register a new user.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "User" // or "Admin"
}
```

**Response:**
```json
{
  "message": "User created successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "User"
  }
}
```

#### POST /auth/login
Login existing user.

**Request:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "User"
  }
}
```

#### GET /auth/me
Get current user info (requires authentication).

**Headers:**
```
Authorization: Bearer jwt_token_here
```

**Response:**
```json
{
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "User"
  }
}
```

## Error Responses

All endpoints return errors in this format:

```json
{
  "error": "Error message here"
}
```

Common status codes:
- 400: Bad Request (validation error)
- 401: Unauthorized (invalid token or credentials)
- 500: Server Error

## Environment Variables

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
JWT_SECRET=your_secret_key
PORT=5001
NODE_ENV=development
```

## Database Schema

### User Model

```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  role: String (enum: ['User', 'Admin'], default: 'User'),
  createdAt: Date,
  updatedAt: Date
}
```

## Security Features

- Password hashing with bcrypt (10 rounds)
- JWT tokens with 7-day expiration
- CORS enabled for all origins
- Protected routes with auth middleware

## Development

```bash
npm install
npm run dev  # Start with nodemon
npm start    # Start without nodemon
```

## Testing with curl

```bash
# Signup
curl -X POST http://localhost:5001/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","password":"test123","role":"User"}'

# Login
curl -X POST http://localhost:5001/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test123"}'

# Get user (replace TOKEN)
curl http://localhost:5001/auth/me \
  -H "Authorization: Bearer TOKEN"
```


## Items Endpoints

### User Endpoints

#### GET /items
Get user's items with pagination, search, and filters.

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `search` (optional): Search in title/description
- `category` (optional): Filter by category
- `status` (optional): Filter by status
- `priority` (optional): Filter by priority
- `sortBy` (optional): Sort field (default: createdAt)
- `sortOrder` (optional): asc or desc (default: desc)

**Response:**
```json
{
  "items": [...],
  "pagination": {
    "total": 25,
    "page": 1,
    "limit": 10,
    "pages": 3
  }
}
```

#### POST /items
Create a new item.

**Request:**
```json
{
  "title": "Task title",
  "description": "Task description",
  "category": "Work",
  "status": "Pending",
  "priority": "High"
}
```

#### PUT /items/:id
Update an item.

**Request:**
```json
{
  "title": "Updated title",
  "status": "Completed"
}
```

#### DELETE /items/:id
Delete an item.

#### GET /items/stats/summary
Get user's item statistics.

**Response:**
```json
{
  "total": 10,
  "byStatus": {
    "pending": 3,
    "inProgress": 4,
    "completed": 3
  },
  "byCategory": [
    { "_id": "Work", "count": 5 },
    { "_id": "Personal", "count": 5 }
  ]
}
```

### Admin Endpoints

#### GET /items/admin/all
Get all users' items (admin only).

**Query Parameters:** Same as GET /items

**Response:** Items include populated userId with name and email

#### DELETE /items/admin/:id
Delete any item (admin only).

#### GET /items/admin/stats/summary
Get system-wide statistics (admin only).

**Response:**
```json
{
  "totalItems": 50,
  "totalUsers": 10,
  "itemsByStatus": [...],
  "itemsByCategory": [...],
  "recentItems": [...]
}
```

## Item Model

```javascript
{
  title: String (required),
  description: String (required),
  category: String (enum: ['Work', 'Personal', 'Shopping', 'Other']),
  status: String (enum: ['Pending', 'In Progress', 'Completed']),
  priority: String (enum: ['Low', 'Medium', 'High']),
  userId: ObjectId (ref: 'User'),
  createdAt: Date,
  updatedAt: Date
}
```
