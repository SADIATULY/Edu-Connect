# EduConnect API Documentation

## Base URL
```
Development: http://localhost:5000/api/v1
Production: https://api.educonnect.bd/api/v1
```

## Authentication

Most endpoints require authentication using JWT tokens. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## API Endpoints

### Authentication

#### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123",
  "role": "student"
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "123",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student"
  }
}
```

#### Refresh Token
```http
POST /auth/refresh
Content-Type: application/json

{
  "refreshToken": "your_refresh_token"
}
```

### Users

#### Get Current User
```http
GET /users/me
Authorization: Bearer <token>
```

#### Update User Profile
```http
PUT /users/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Doe Updated",
  "phone": "+8801712345678"
}
```

### Admissions

#### Get All Admissions
```http
GET /admissions
Authorization: Bearer <token>
```

#### Create Admission Application
```http
POST /admissions
Authorization: Bearer <token>
Content-Type: application/json

{
  "studentName": "John Doe",
  "email": "john@example.com",
  "phone": "+8801712345678",
  "class": "9",
  "previousSchool": "ABC School",
  "documents": []
}
```

#### Get Admission by ID
```http
GET /admissions/:id
Authorization: Bearer <token>
```

#### Update Admission Status (Admin Only)
```http
PUT /admissions/:id/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "approved"
}
```

### Results

#### Get All Results
```http
GET /results
Authorization: Bearer <token>
```

Query Parameters:
- `studentId` - Filter by student ID
- `examType` - Filter by exam type
- `year` - Filter by year
- `class` - Filter by class

#### Publish Result (Admin Only)
```http
POST /results
Authorization: Bearer <token>
Content-Type: application/json

{
  "studentId": "123",
  "examType": "midterm",
  "year": "2025",
  "class": "9",
  "subjects": [
    {
      "name": "Mathematics",
      "marks": 85,
      "grade": "A"
    }
  ],
  "totalMarks": 500,
  "obtainedMarks": 425,
  "grade": "A",
  "gpa": 4.5
}
```

### Textbooks

#### Get All Textbooks
```http
GET /textbooks
```

Query Parameters:
- `class` - Filter by class
- `subject` - Filter by subject
- `language` - Filter by language (bangla/english)

#### Get Textbook by ID
```http
GET /textbooks/:id
```

#### Upload Textbook (Admin Only)
```http
POST /textbooks
Authorization: Bearer <token>
Content-Type: multipart/form-data

{
  "title": "Mathematics - Class 9",
  "class": "9",
  "subject": "Mathematics",
  "language": "bangla",
  "file": <file>
}
```

### News

#### Get All News
```http
GET /news
```

Query Parameters:
- `category` - Filter by category
- `limit` - Limit number of results
- `page` - Page number

#### Get News by ID
```http
GET /news/:id
```

#### Create News (Admin Only)
```http
POST /news
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "New Academic Year Announcement",
  "content": "The new academic year will start from...",
  "category": "announcement",
  "author": "Admin",
  "featured": true
}
```

### Admin

#### Get Dashboard Stats (Admin Only)
```http
GET /admin/stats
Authorization: Bearer <token>
```

#### Get All Users (Admin Only)
```http
GET /admin/users
Authorization: Bearer <token>
```

Query Parameters:
- `role` - Filter by role
- `status` - Filter by status
- `search` - Search by name or email

#### Update User Role (Admin Only)
```http
PUT /admin/users/:id/role
Authorization: Bearer <token>
Content-Type: application/json

{
  "role": "admin"
}
```

## Error Responses

All error responses follow this format:

```json
{
  "success": false,
  "message": "Error message here",
  "errors": []
}
```

### Common Status Codes

- `200 OK` - Request succeeded
- `201 Created` - Resource created successfully
- `400 Bad Request` - Invalid request data
- `401 Unauthorized` - Authentication required
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

## Rate Limiting

API requests are limited to:
- 100 requests per 15 minutes for authenticated users
- 20 requests per 15 minutes for unauthenticated users

## Pagination

Endpoints that return lists support pagination:

```http
GET /endpoint?page=1&limit=10
```

Response includes pagination metadata:

```json
{
  "success": true,
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "pages": 10
  }
}
```

## File Uploads

Maximum file size: 10MB

Allowed file types:
- Documents: pdf, doc, docx
- Images: jpg, jpeg, png, gif

## Webhooks

Coming soon...

## Support

For API support, contact: api-support@educonnect.bd
