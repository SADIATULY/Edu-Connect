# 🏗️ EduConnect System Architecture

> **Comprehensive architectural overview and design patterns**

---

## 📑 Table of Contents

- [System Overview](#system-overview)
- [Architecture Diagram](#architecture-diagram)
- [Technology Stack](#technology-stack)
- [Frontend Architecture](#-frontend-architecture)
- [Backend Architecture](#-backend-architecture)
- [Database Design](#-database-design)
- [Security Architecture](#-security-architecture)
- [Deployment Architecture](#-deployment-architecture)

---

## System Overview

EduConnect follows a **modern three-tier architecture** with clear separation of concerns:

```
┌─────────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                        │
│                   (React + Tailwind CSS)                     │
└─────────────────────────────────────────────────────────────┘
                            ↕ REST API
┌─────────────────────────────────────────────────────────────┐
│                     APPLICATION LAYER                        │
│                   (Node.js + Express.js)                     │
└─────────────────────────────────────────────────────────────┘
                            ↕ Mongoose ODM
┌─────────────────────────────────────────────────────────────┐
│                       DATA LAYER                             │
│                     (MongoDB Database)                       │
└─────────────────────────────────────────────────────────────┘
```

---

## Architecture Diagram

### High-Level System Architecture

```
                                 INTERNET
                                    │
                                    ↓
                    ┌───────────────────────────┐
                    │     Load Balancer         │
                    │     (NGINX / AWS ALB)     │
                    └───────────────────────────┘
                              │
                ┌─────────────┴─────────────┐
                ↓                           ↓
    ┌──────────────────────┐    ┌──────────────────────┐
    │   Frontend Server    │    │   Frontend Server    │
    │   (React + Vite)     │    │   (React + Vite)     │
    │   Port: 3000         │    │   Port: 3000         │
    └──────────────────────┘    └──────────────────────┘
                │                           │
                └─────────────┬─────────────┘
                              ↓
                    ┌───────────────────────────┐
                    │     API Gateway           │
                    │     (Express Router)      │
                    └───────────────────────────┘
                              │
                ┌─────────────┼─────────────┐
                ↓             ↓             ↓
    ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
    │   Backend    │  │   Backend    │  │   Backend    │
    │   Server 1   │  │   Server 2   │  │   Server 3   │
    │   Port: 5000 │  │   Port: 5001 │  │   Port: 5002 │
    └──────────────┘  └──────────────┘  └──────────────┘
                │             │             │
                └─────────────┼─────────────┘
                              ↓
                    ┌───────────────────────────┐
                    │   MongoDB Cluster         │
                    │   (Primary + Replicas)    │
                    └───────────────────────────┘
                              │
                    ┌─────────┴──────────┐
                    ↓                    ↓
            ┌───────────────┐    ┌───────────────┐
            │ File Storage  │    │  Redis Cache  │
            │ (AWS S3/Local)│    │  (Sessions)   │
            └───────────────┘    └───────────────┘
```

---

## Technology Stack

### 🎨 Frontend Stack

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENT BROWSER                        │
├─────────────────────────────────────────────────────────┤
│  React 18.2         │  UI Framework                     │
│  React Router 6.20  │  Client-side Routing              │
│  Tailwind CSS 3.4   │  Utility-first CSS                │
│  Axios 1.6          │  HTTP Client                      │
│  Context API        │  State Management                 │
│  AOS 2.3            │  Scroll Animations                │
├─────────────────────────────────────────────────────────┤
│  Vite 5.4           │  Build Tool & Dev Server          │
│  ESLint             │  Code Quality                     │
│  Prettier           │  Code Formatting                  │
└─────────────────────────────────────────────────────────┘
```

### ⚙️ Backend Stack

```
┌─────────────────────────────────────────────────────────┐
│                    SERVER RUNTIME                        │
├─────────────────────────────────────────────────────────┤
│  Node.js ≥12       │  JavaScript Runtime                │
│  Express 4.17      │  Web Framework                     │
│  Mongoose 8.19     │  MongoDB ODM                       │
│  JWT 9.0           │  Authentication                    │
│  Bcrypt            │  Password Hashing                  │
│  Express Validator │  Input Validation                  │
│  Multer 1.4        │  File Upload                       │
│  Nodemailer 7.0    │  Email Service                     │
│  Cors              │  Cross-Origin Resource Sharing     │
├─────────────────────────────────────────────────────────┤
│  Nodemon           │  Development Hot Reload            │
│  Jest              │  Testing Framework                 │
│  Supertest         │  API Testing                       │
└─────────────────────────────────────────────────────────┘
```

### 🗄️ Database & Storage

```
┌─────────────────────────────────────────────────────────┐
│                    DATA STORAGE                          │
├─────────────────────────────────────────────────────────┤
│  MongoDB 8.19      │  NoSQL Document Database           │
│  Redis (Optional)  │  Caching & Session Storage         │
│  AWS S3 / Local    │  File & Media Storage              │
└─────────────────────────────────────────────────────────┘
```

---

## 🎨 Frontend Architecture

### Component Hierarchy

```
App.jsx (Root)
│
├── AuthContext.Provider
│   └── ThemeContext.Provider
│       │
│       ├── Header
│       │   ├── Logo
│       │   ├── Navbar
│       │   └── UserMenu
│       │
│       ├── Router
│       │   │
│       │   ├── Public Routes
│       │   │   ├── Home
│       │   │   ├── About
│       │   │   ├── Contact
│       │   │   └── Auth
│       │   │       ├── Login
│       │   │       ├── Register
│       │   │       └── ForgotPassword
│       │   │
│       │   ├── Protected Routes (User)
│       │   │   └── UserPanel
│       │   │       ├── Dashboard
│       │   │       ├── Profile
│       │   │       ├── Results
│       │   │       ├── Admissions
│       │   │       └── Textbooks
│       │   │
│       │   └── Protected Routes (Admin)
│       │       └── AdminPanel
│       │           ├── Dashboard
│       │           ├── UserManagement
│       │           ├── AdmissionManager
│       │           ├── ResultManager
│       │           └── ContentManager
│       │
│       └── Footer
│           ├── FooterLinks
│           └── SocialMedia
```

### State Management Flow

```
┌─────────────────────────────────────────────────────────┐
│                   Context Providers                      │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌────────────────┐  ┌────────────────┐                │
│  │  AuthContext   │  │ ThemeContext   │                │
│  ├────────────────┤  ├────────────────┤                │
│  │ • user         │  │ • theme        │                │
│  │ • token        │  │ • toggleTheme  │                │
│  │ • login()      │  │                │                │
│  │ • logout()     │  │                │                │
│  │ • isAuth       │  │                │                │
│  └────────────────┘  └────────────────┘                │
│         │                     │                         │
│         └─────────┬───────────┘                         │
│                   ↓                                     │
│         ┌──────────────────┐                            │
│         │   Components     │                            │
│         │  (via useAuth,   │                            │
│         │   useTheme)      │                            │
│         └──────────────────┘                            │
└─────────────────────────────────────────────────────────┘
```

### API Service Layer

```
Component
    ↓
Custom Hook (useApi)
    ↓
Service Function
    ↓
Axios Instance (Interceptors)
    ↓
REST API Endpoint
    ↓
Response Handling
    ↓
State Update
    ↓
UI Re-render
```

---

## ⚙️ Backend Architecture

### Request Flow

```
HTTP Request
    ↓
┌──────────────────────────────────────────┐
│         MIDDLEWARE PIPELINE              │
├──────────────────────────────────────────┤
│  1. CORS Middleware                      │
│  2. Body Parser                          │
│  3. Cookie Parser                        │
│  4. Morgan Logger                        │
│  5. Auth Middleware (Protected Routes)   │
│  6. Role Middleware (Admin Routes)       │
│  7. Validation Middleware                │
└──────────────────────────────────────────┘
    ↓
┌──────────────────────────────────────────┐
│            ROUTE HANDLER                 │
├──────────────────────────────────────────┤
│  Express Router matches route            │
└──────────────────────────────────────────┘
    ↓
┌──────────────────────────────────────────┐
│           CONTROLLER                     │
├──────────────────────────────────────────┤
│  • Receives request                      │
│  • Validates input                       │
│  • Calls service layer                   │
│  • Formats response                      │
└──────────────────────────────────────────┘
    ↓
┌──────────────────────────────────────────┐
│         SERVICE LAYER                    │
├──────────────────────────────────────────┤
│  • Business Logic                        │
│  • Data Processing                       │
│  • External API calls                    │
│  • Email/Notification sending            │
└──────────────────────────────────────────┘
    ↓
┌──────────────────────────────────────────┐
│           MODEL LAYER                    │
├──────────────────────────────────────────┤
│  • Database queries                      │
│  • Data validation                       │
│  • Schema methods                        │
└──────────────────────────────────────────┘
    ↓
┌──────────────────────────────────────────┐
│          MONGODB DATABASE                │
└──────────────────────────────────────────┘
    ↓
Response sent back through layers
```

### API Route Structure

```
/api
│
├── /auth
│   ├── POST   /register
│   ├── POST   /login
│   ├── POST   /logout
│   ├── GET    /me
│   ├── POST   /forgot-password
│   └── POST   /reset-password
│
├── /users
│   ├── GET    /profile
│   ├── PUT    /profile
│   ├── PUT    /change-password
│   └── DELETE /account
│
├── /admin
│   ├── GET    /dashboard
│   ├── GET    /users
│   ├── PUT    /users/:id
│   ├── DELETE /users/:id
│   └── GET    /analytics
│
├── /admissions
│   ├── POST   /
│   ├── GET    /
│   ├── GET    /:id
│   ├── PUT    /:id
│   └── DELETE /:id
│
├── /results
│   ├── POST   /
│   ├── GET    /
│   ├── GET    /:id
│   ├── PUT    /:id
│   └── DELETE /:id
│
├── /news
│   ├── POST   /
│   ├── GET    /
│   ├── GET    /:id
│   ├── PUT    /:id
│   └── DELETE /:id
│
└── /textbooks
    ├── POST   /
    ├── GET    /
    ├── GET    /:id
    ├── PUT    /:id
    └── DELETE /:id
```

---

## 🗄️ Database Design

### Entity Relationship Diagram

```
┌─────────────────┐
│     User        │
├─────────────────┤
│ _id (PK)        │
│ name            │
│ email (UNIQUE)  │
│ password (HASH) │
│ role (ENUM)     │
│ avatar          │
│ phone           │
│ createdAt       │
│ updatedAt       │
└─────────────────┘
        │
        │ 1:1
        ↓
┌─────────────────┐
│    Student      │
├─────────────────┤
│ _id (PK)        │
│ userId (FK)     │◄─────┐
│ studentId       │      │
│ class           │      │ 1:N
│ section         │      │
│ roll            │      │
│ institution     │      │
│ board           │      │
│ createdAt       │      │
└─────────────────┘      │
        │                │
        │ 1:N            │
        ↓                │
┌─────────────────┐      │
│   Admission     │      │
├─────────────────┤      │
│ _id (PK)        │      │
│ studentId (FK)  │──────┤
│ course          │      │
│ institution     │      │
│ status (ENUM)   │      │
│ documents []    │      │
│ submittedAt     │      │
│ processedAt     │      │
└─────────────────┘      │
                         │
┌─────────────────┐      │
│    Result       │      │
├─────────────────┤      │
│ _id (PK)        │      │
│ studentId (FK)  │──────┤
│ exam            │      │
│ year            │      │
│ subjects []     │      │
│ totalMarks      │      │
│ gpa             │      │
│ publishedAt     │      │
└─────────────────┘      │
                         │
┌─────────────────┐      │
│      News       │      │
├─────────────────┤      │
│ _id (PK)        │      │
│ title           │      │
│ content         │      │
│ author (FK)     │──────┘
│ category        │
│ image           │
│ publishedAt     │
│ updatedAt       │
└─────────────────┘

┌─────────────────┐
│    Textbook     │
├─────────────────┤
│ _id (PK)        │
│ title           │
│ class           │
│ subject         │
│ board           │
│ fileUrl         │
│ downloadCount   │
│ uploadedAt      │
└─────────────────┘
```

### Database Schema Details

#### User Collection
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique, lowercase),
  password: String (required, hashed),
  role: String (enum: ['student', 'teacher', 'admin']),
  avatar: String (URL),
  phone: String,
  isActive: Boolean (default: true),
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

#### Student Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: 'User'),
  studentId: String (unique),
  class: String,
  section: String,
  roll: Number,
  institution: String,
  board: String,
  dateOfBirth: Date,
  guardian: {
    name: String,
    phone: String,
    email: String
  },
  address: {
    street: String,
    city: String,
    district: String,
    postalCode: String
  },
  createdAt: Date
}
```

---

## 🔒 Security Architecture

### Authentication Flow

```
1. User Login Request
    ↓
2. Server validates credentials
    ↓
3. Password comparison (bcrypt)
    ↓
4. Generate JWT Token
    ↓
5. Send token to client
    ↓
6. Client stores token (localStorage/cookie)
    ↓
7. Include token in subsequent requests (Authorization header)
    ↓
8. Server validates token on protected routes
    ↓
9. Grant/Deny access
```

### JWT Token Structure

```javascript
{
  header: {
    alg: 'HS256',
    typ: 'JWT'
  },
  payload: {
    userId: '507f1f77bcf86cd799439011',
    email: 'user@example.com',
    role: 'student',
    iat: 1234567890,  // Issued at
    exp: 1235172690   // Expires in 7 days
  },
  signature: 'HMAC-SHA256(...)'
}
```

### Security Layers

```
┌─────────────────────────────────────────────────────────┐
│                    SECURITY LAYERS                       │
├─────────────────────────────────────────────────────────┤
│  1. HTTPS/TLS Encryption                                │
│  2. CORS Policy                                         │
│  3. Rate Limiting                                       │
│  4. Input Validation & Sanitization                     │
│  5. JWT Authentication                                  │
│  6. Role-Based Access Control (RBAC)                    │
│  7. Password Hashing (bcrypt)                           │
│  8. XSS Protection                                      │
│  9. CSRF Protection                                     │
│  10. SQL/NoSQL Injection Prevention                     │
└─────────────────────────────────────────────────────────┘
```

---

## 🚀 Deployment Architecture

### Docker Container Architecture

```
┌──────────────────────────────────────────────────────────┐
│                    DOCKER HOST                            │
├──────────────────────────────────────────────────────────┤
│                                                           │
│  ┌────────────────────┐  ┌────────────────────┐         │
│  │  Frontend Container│  │  Backend Container │         │
│  ├────────────────────┤  ├────────────────────┤         │
│  │ • NGINX            │  │ • Node.js          │         │
│  │ • React Build      │  │ • Express App      │         │
│  │ • Port: 80/443     │  │ • Port: 5000       │         │
│  └────────────────────┘  └────────────────────┘         │
│           │                       │                      │
│           └───────────┬───────────┘                      │
│                       ↓                                  │
│           ┌────────────────────┐                         │
│           │  MongoDB Container │                         │
│           ├────────────────────┤                         │
│           │ • MongoDB 8.19     │                         │
│           │ • Port: 27017      │                         │
│           │ • Volume: /data/db │                         │
│           └────────────────────┘                         │
│                                                           │
│  ┌────────────────────┐  ┌────────────────────┐         │
│  │  Redis Container   │  │  Storage Volume    │         │
│  │  (Cache/Sessions)  │  │  (File Uploads)    │         │
│  └────────────────────┘  └────────────────────┘         │
│                                                           │
└──────────────────────────────────────────────────────────┘
```

### Production Deployment Options

#### Option 1: Cloud Platform (AWS)
```
Route 53 (DNS)
    ↓
CloudFront (CDN)
    ↓
Application Load Balancer
    ↓
ECS/EC2 Instances
    ├── Frontend Containers
    └── Backend Containers
        ↓
DocumentDB / MongoDB Atlas
```

#### Option 2: Platform as a Service
```
Vercel (Frontend)  +  Heroku/Railway (Backend)  +  MongoDB Atlas (Database)
```

---

## 📊 System Monitoring

```
┌──────────────────────────────────────────────────────────┐
│                   MONITORING STACK                        │
├──────────────────────────────────────────────────────────┤
│  Application Logs → Winston/Morgan                       │
│  Error Tracking → Sentry                                 │
│  Performance → New Relic / DataDog                       │
│  Uptime → UptimeRobot                                    │
│  Analytics → Google Analytics                            │
└──────────────────────────────────────────────────────────┘
```

---

## 🔄 CI/CD Pipeline

```
Code Push (GitHub)
    ↓
GitHub Actions Triggered
    ↓
┌─────────────────────────────────┐
│  1. Checkout Code               │
│  2. Install Dependencies        │
│  3. Run Linters (ESLint)        │
│  4. Run Tests (Jest)            │
│  5. Build Application           │
│  6. Run Security Scan           │
└─────────────────────────────────┘
    ↓
┌─────────────────────────────────┐
│  Deploy to Staging              │
│  • Run Integration Tests        │
│  • Manual Approval Required     │
└─────────────────────────────────┘
    ↓
┌─────────────────────────────────┐
│  Deploy to Production           │
│  • Build Docker Images          │
│  • Push to Registry             │
│  • Update Kubernetes/ECS        │
│  • Health Check                 │
└─────────────────────────────────┘
    ↓
Deployment Complete
```

---

## 🎯 Design Patterns Used

### Frontend Patterns
- **Component Pattern** - Reusable UI components
- **Container/Presenter Pattern** - Logic separation
- **Higher-Order Components** - Component enhancement
- **Custom Hooks Pattern** - Logic reusability
- **Context Pattern** - State management

### Backend Patterns
- **MVC Pattern** - Model-View-Controller
- **Repository Pattern** - Data access abstraction
- **Service Layer Pattern** - Business logic separation
- **Middleware Pattern** - Request processing
- **Factory Pattern** - Object creation

---

## 📈 Performance Optimization

### Frontend
- Code splitting & lazy loading
- Image optimization
- CSS minification
- Tree shaking
- Browser caching
- CDN for static assets

### Backend
- Database indexing
- Query optimization
- Response caching (Redis)
- Connection pooling
- Compression (gzip)
- Load balancing

---

<div align="center">

**For implementation details, see [README.md](README.md) and [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)**

© 2025 EduConnect

</div>
