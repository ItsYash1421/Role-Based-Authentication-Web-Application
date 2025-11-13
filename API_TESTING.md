# API Testing Guide

Complete guide to test all API endpoints using curl.

## Setup

First, start the backend server:
```bash
cd backend
npm run dev
```

Server should be running on http://localhost:5001

## 1. Authentication

### Signup (User)
```bash
curl -X POST http://localhost:5001/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "User"
  }'
```

### Signup (Admin)
```bash
curl -X POST http://localhost:5001/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@example.com",
    "password": "admin123",
    "role": "Admin"
  }'
```

**Save the token from the response!**

### Login
```bash
curl -X POST http://localhost:5001/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get Current User
```bash
curl http://localhost:5001/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 2. Items (User Endpoints)

Replace `YOUR_TOKEN_HERE` with your actual JWT token.

### Create Item
```bash
curl -X POST http://localhost:5001/items \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "title": "Complete project documentation",
    "description": "Write comprehensive docs for the API",
    "category": "Work",
    "status": "In Progress",
    "priority": "High"
  }'
```

### Get All Items (with pagination)
```bash
curl "http://localhost:5001/items?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Get Items with Search
```bash
curl "http://localhost:5001/items?search=project" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Get Items with Filters
```bash
curl "http://localhost:5001/items?category=Work&status=Pending&priority=High" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Get Single Item
```bash
curl http://localhost:5001/items/ITEM_ID_HERE \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Update Item
```bash
curl -X PUT http://localhost:5001/items/ITEM_ID_HERE \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "status": "Completed",
    "priority": "Medium"
  }'
```

### Delete Item
```bash
curl -X DELETE http://localhost:5001/items/ITEM_ID_HERE \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Get User Statistics
```bash
curl http://localhost:5001/items/stats/summary \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 3. Items (Admin Endpoints)

Use admin token for these endpoints.

### Get All Users' Items
```bash
curl "http://localhost:5001/items/admin/all?page=1&limit=10" \
  -H "Authorization: Bearer ADMIN_TOKEN_HERE"
```

### Get All Items with Filters
```bash
curl "http://localhost:5001/items/admin/all?category=Work&status=Pending" \
  -H "Authorization: Bearer ADMIN_TOKEN_HERE"
```

### Delete Any Item (Admin)
```bash
curl -X DELETE http://localhost:5001/items/admin/ITEM_ID_HERE \
  -H "Authorization: Bearer ADMIN_TOKEN_HERE"
```

### Get System Statistics
```bash
curl http://localhost:5001/items/admin/stats/summary \
  -H "Authorization: Bearer ADMIN_TOKEN_HERE"
```

## Query Parameters

### Pagination
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)

### Search
- `search` - Search in title and description

### Filters
- `category` - Filter by category (Work, Personal, Shopping, Other)
- `status` - Filter by status (Pending, In Progress, Completed)
- `priority` - Filter by priority (Low, Medium, High)

### Sorting
- `sortBy` - Field to sort by (default: createdAt)
- `sortOrder` - Sort order: asc or desc (default: desc)

## Example: Complex Query
```bash
curl "http://localhost:5001/items?page=1&limit=5&search=project&category=Work&status=In%20Progress&priority=High&sortBy=createdAt&sortOrder=desc" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Response Examples

### Success Response (Create Item)
```json
{
  "message": "Item created successfully",
  "item": {
    "_id": "6915b727f7ebb820f29c9f23",
    "title": "Complete project documentation",
    "description": "Write comprehensive docs for the API",
    "category": "Work",
    "status": "In Progress",
    "priority": "High",
    "userId": "6915b683f7ebb820f29c9f20",
    "createdAt": "2025-11-13T10:47:03.052Z",
    "updatedAt": "2025-11-13T10:47:03.052Z"
  }
}
```

### Success Response (Get Items)
```json
{
  "items": [
    {
      "_id": "6915b727f7ebb820f29c9f23",
      "title": "Complete project documentation",
      "description": "Write comprehensive docs for the API",
      "category": "Work",
      "status": "In Progress",
      "priority": "High",
      "userId": "6915b683f7ebb820f29c9f20",
      "createdAt": "2025-11-13T10:47:03.052Z",
      "updatedAt": "2025-11-13T10:47:03.052Z"
    }
  ],
  "pagination": {
    "total": 1,
    "page": 1,
    "limit": 10,
    "pages": 1
  }
}
```

### Error Response
```json
{
  "error": "Item not found"
}
```

## Testing Workflow

1. **Create two users** (one User, one Admin)
2. **Login as User** and save token
3. **Create several items** with different categories/statuses
4. **Test search** with various queries
5. **Test filters** (category, status, priority)
6. **Test pagination** with different page numbers
7. **Update an item** status
8. **Login as Admin** and save admin token
9. **View all items** from all users
10. **Check admin statistics**
11. **Delete an item** as admin

## Common Issues

**401 Unauthorized**
- Token is missing or invalid
- Token has expired (7 days)
- User doesn't exist

**403 Forbidden**
- Trying to access admin endpoint without admin role

**404 Not Found**
- Item doesn't exist
- Item belongs to another user (for user endpoints)

**400 Bad Request**
- Missing required fields
- Invalid data format
