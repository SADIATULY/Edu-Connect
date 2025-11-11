# 📘 EduConnect - Complete Documentation

> **Comprehensive guide to the EduConnect educational platform**

---

## 📑 Table of Contents

1. [Project Overview](#project-overview)
2. [Architecture](#architecture)
3. [Technology Stack](#technology-stack)
4. [Project Structure](#project-structure)
5. [Features](#features)
6. [Installation & Setup](#installation--setup)
7. [Configuration](#configuration)
8. [Running the Application](#running-the-application)
9. [API Documentation](#api-documentation)
10. [Database Schema](#database-schema)
11. [Security](#security)
12. [Deployment](#deployment)
13. [Testing](#testing)
14. [Contributing](#contributing)
15. [Troubleshooting](#troubleshooting)

---

## Project Overview

### What is EduConnect?

**EduConnect** is a comprehensive, full-stack educational platform designed to streamline and modernize educational processes in Bangladesh. It connects students, educators, and administrators through a unified digital ecosystem.

### Key Objectives

- 🎓 **Simplify Admissions** - Streamline university application and processing
- 📊 **Result Management** - Real-time academic performance tracking
- 📚 **Digital Textbooks** - Easy access to NCTB curriculum materials
- 🤖 **AI-Powered Learning** - Intelligent educational assistance
- 📰 **Educational Content** - News, updates, and learning resources
- 👥 **User Management** - Comprehensive admin control panel

### Two-Part Application Structure

EduConnect consists of **two completely separate web applications**:

#### 1. **User Website** (Port 3000)
- **Purpose**: Public-facing platform for students and general users
- **Location**: `./frontend/`
- **Technology**: React 18 + Vite + Tailwind CSS
- **Features**:
  - Student portal and dashboard
  - Admission applications
  - Result viewing and tracking
  - Digital textbook access
  - News and announcements
  - AI-powered learning assistant
  - University portal explorer
  - User authentication (Google OAuth + JWT)

#### 2. **Admin Portal** (Port 3001)
- **Purpose**: Comprehensive management panel for administrators
- **Location**: `./admin/`
- **Technology**: React 18 + Vite + Tailwind CSS + React Charts
- **Features**:
  - Analytics dashboard with real-time statistics
  - User management (CRUD operations)
  - Admission application processing
  - Result publication and management
  - Content management system
  - System configuration and settings
  - Admin authentication (JWT)

#### 3. **Backend API** (Port 5001)
- **Purpose**: Shared RESTful API server for both applications
- **Location**: `./backend/`
- **Technology**: Node.js + Express + MongoDB
- **Features**:
  - Authentication & authorization (JWT)
  - Database operations (Mongoose ODM)
  - Email notifications (Nodemailer)
  - File upload handling (Multer)
  - Input validation
  - Error handling middleware
  - CORS configuration

---

## Architecture

### System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      EduConnect Platform                     │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  👥 User Website          🔧 Backend API      👨‍💼 Admin Panel  │
│  (Port 3000)             (Port 5001)         (Port 3001)    │
│                                                              │
│  ┌──────────────┐        ┌──────────────┐   ┌─────────────┐│
│  │   React      │◄──────►│   Express    │◄─►│   React     ││
│  │   Router     │  API   │   MongoDB    │   │   Charts    ││
│  │   Tailwind   │ Calls  │   JWT Auth   │   │   Admin UI  ││
│  └──────────────┘        └──────────────┘   └─────────────┘│
│       ▲                         ▲                   ▲        │
│       │                         │                   │        │
└───────┼─────────────────────────┼───────────────────┼────────┘
        │                         │                   │
   Students &               MongoDB Atlas        Administrators
   General Users            Database              Only
```

### Request Flow

```
User Action (Browser)
    ↓
Frontend (React)
    ↓
Axios HTTP Request
    ↓
Backend API (Express)
    ↓
Middleware Pipeline
    ├─ CORS
    ├─ Body Parser
    ├─ Authentication (JWT)
    ├─ Authorization (Role Check)
    └─ Validation
    ↓
Controller
    ↓
Service Layer (Business Logic)
    ↓
Model (Mongoose)
    ↓
MongoDB Database
    ↓
Response
    ↓
Frontend State Update
    ↓
UI Re-render
```

### Three-Tier Architecture

1. **Presentation Layer** (React Frontend)
   - User Interface Components
   - State Management (Context API)
   - Client-side Routing
   - Form Validation

2. **Application Layer** (Express Backend)
   - RESTful API Endpoints
   - Business Logic
   - Authentication & Authorization
   - Data Validation
   - Email Services

3. **Data Layer** (MongoDB)
   - Document Storage
   - Data Relationships
   - Indexing
   - Aggregation

---

## Technology Stack

### Frontend Technologies

#### User Website (`./frontend/`)
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.2.0 | UI Framework |
| React Router | 6.20.0 | Client-side Routing |
| Vite | 5.4.11 | Build Tool & Dev Server |
| Tailwind CSS | 3.4.0 | Utility-first CSS |
| Axios | 1.6.0 | HTTP Client |
| AOS | 2.3.1 | Scroll Animations |
| Framer Motion | 12.23.24 | Advanced Animations |
| Lucide React | 0.552.0 | Icon Library |
| React Dropzone | 14.3.8 | File Upload UI |

#### Admin Portal (`./admin/`)
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.2.0 | UI Framework |
| React Router | 6.20.0 | Navigation |
| Vite | 5.4.11 | Build Tool |
| Tailwind CSS | 3.4.0 | Styling |
| Chart.js | 4.4.0 | Data Visualization |
| React Chartjs 2 | 5.2.0 | React Chart Wrapper |
| React Icons | 4.12.0 | Icon Components |
| React Toastify | 9.1.3 | Notifications |
| Axios | 1.6.0 | API Communication |

### Backend Technologies (`./backend/`)

| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | ≥12.0.0 | JavaScript Runtime |
| Express.js | 4.17.1 | Web Framework |
| MongoDB | 8.19.2 | NoSQL Database |
| Mongoose | 8.19.2 | MongoDB ODM |
| JWT | 9.0.2 | Authentication Tokens |
| Bcrypt/Bcryptjs | 6.0.0/2.4.3 | Password Hashing |
| Nodemailer | 7.0.10 | Email Service |
| Multer | 1.4.2 | File Upload Handling |
| Express Validator | 6.6.1 | Input Validation |
| Passport | 0.7.0 | Authentication Middleware |
| Passport Google OAuth20 | 2.0.0 | Google Authentication |
| CORS | 2.8.5 | Cross-Origin Resource Sharing |
| Dotenv | 8.2.0 | Environment Variables |

### Development Tools

- **Nodemon** - Auto-reload during development
- **ESLint** - Code quality and linting
- **Prettier** - Code formatting
- **Git** - Version control
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration

---

## Project Structure

### Root Directory

```
EduConnect/
├── 📂 frontend/              # User Website (Port 3000)
├── 📂 admin/                 # Admin Portal (Port 3001)
├── 📂 backend/               # API Server (Port 5001)
├── 📂 docs/                  # Additional documentation
├── 📄 package.json           # Root dependencies & scripts
├── 📄 docker-compose.yml     # Docker orchestration
├── 📄 README.md              # Project introduction
├── 📄 DOCUMENTATION.md       # This file
├── 📄 ARCHITECTURE.md        # Architecture details
├── 📄 CHANGELOG.md           # Version history
├── 📄 CONTRIBUTING.md        # Contribution guidelines
├── 📄 SECURITY.md            # Security policies
├── 📄 LICENSE                # MIT License
└── 📄 .env.example           # Environment template
```

### Frontend Structure (`./frontend/`)

```
frontend/
├── 📄 index.html                # Entry HTML
├── 📄 package.json              # Dependencies
├── 📄 vite.config.js           # Vite configuration
├── 📄 tailwind.config.js       # Tailwind CSS config
├── 📄 postcss.config.js        # PostCSS config
├── 📄 Dockerfile               # Docker config
│
├── 📁 public/                   # Static assets
│   └── assets/
│
└── 📁 src/                      # Source code
    ├── 📄 index.jsx            # App entry point
    ├── 📄 App.jsx              # Root component
    │
    ├── 📁 components/          # React components
    │   ├── admission/          # Admission forms & status
    │   ├── aiAssistant/        # AI learning assistant
    │   ├── auth/               # Login, signup, OAuth
    │   ├── common/             # Shared components
    │   ├── layout/             # Layout components
    │   ├── news/               # News & announcements
    │   ├── universityPortal/   # University explorer
    │   └── user/               # User dashboard components
    │
    ├── 📁 pages/               # Page components
    │   ├── Home.jsx
    │   ├── UserPanel.jsx
    │   ├── TextbooksPage.jsx
    │   └── ResultsPage.jsx
    │
    ├── 📁 context/             # React Context
    │   ├── AuthContext.jsx
    │   ├── ThemeContext.jsx
    │   └── LanguageContext.jsx
    │
    ├── 📁 services/            # API services
    │   ├── authService.js
    │   ├── admissionService.js
    │   ├── resultService.js
    │   └── textbookService.js
    │
    ├── 📁 hooks/               # Custom React hooks
    ├── 📁 utils/               # Utility functions
    └── 📁 styles/              # Global styles
        └── index.css
```

### Admin Portal Structure (`./admin/`)

```
admin/
├── 📄 package.json              # Dependencies
├── 📄 vite.config.js           # Vite config (Port 3001)
├── 📄 tailwind.config.js       # Tailwind config
│
└── 📁 src/
    ├── 📄 App.jsx              # Admin app root
    ├── 📄 index.jsx            # Entry point
    │
    ├── 📁 pages/               # Admin pages
    │   ├── Login.jsx           # Admin login
    │   ├── Dashboard.jsx       # Analytics dashboard
    │   ├── UserManagement.jsx  # User CRUD
    │   ├── AdmissionManagement.jsx  # Admission processing
    │   ├── ResultManagement.jsx     # Result publication
    │   ├── ContentManagement.jsx    # Content CMS
    │   ├── Settings.jsx        # System settings
    │   ├── Profile.jsx         # Admin profile
    │   └── NotFound.jsx        # 404 page
    │
    ├── 📁 components/          # Admin components
    │   ├── common/             # Shared components
    │   └── layout/             # Layout components
    │       ├── Layout.jsx
    │       ├── Sidebar.jsx
    │       └── Header.jsx
    │
    ├── 📁 context/
    │   └── AuthContext.jsx     # Admin auth context
    │
    ├── 📁 services/
    │   └── adminService.js     # Admin API calls
    │
    └── 📁 styles/
        └── index.css
```

### Backend Structure (`./backend/`)

```
backend/
├── 📄 package.json              # Dependencies
├── 📄 Dockerfile                # Docker config
│
├── 📁 src/
    ├── 📄 server.js            # Server entry point
    ├── 📄 app.js               # Express app setup
    │
    ├── 📁 config/              # Configuration
    │   ├── database.js         # MongoDB connection
    │   ├── env.js              # Environment variables
    │   ├── jwt.js              # JWT configuration
    │   └── passport.js         # Passport strategies
    │
    ├── 📁 models/              # Mongoose models
    │   ├── User.js
    │   ├── Admin.js
    │   ├── Student.js
    │   ├── Admission.js
    │   ├── Result.js
    │   ├── Textbook.js
    │   └── News.js
    │
    ├── 📁 controllers/         # Request handlers
    │   ├── authController.js
    │   ├── userController.js
    │   ├── adminController.js
    │   ├── admissionController.js
    │   ├── resultController.js
    │   ├── textbookController.js
    │   └── newsController.js
    │
    ├── 📁 routes/              # API routes
    │   ├── authRoutes.js
    │   ├── userRoutes.js
    │   ├── adminRoutes.js
    │   ├── admissionRoutes.js
    │   ├── resultRoutes.js
    │   ├── textbookRoutes.js
    │   └── newsRoutes.js
    │
    ├── 📁 middleware/          # Middleware functions
    │   ├── authMiddleware.js   # JWT verification
    │   ├── roleMiddleware.js   # Role-based access
    │   ├── validationMiddleware.js
    │   └── errorMiddleware.js
    │
    ├── 📁 services/            # Business logic
    │   ├── emailService.js
    │   └── fileService.js
    │
    └── 📁 utils/               # Utility functions
        └── helpers.js
```

---

## Features

### User Website Features

#### 🎓 Admission Management
- **Online Application Submission**
  - Multi-step application form
  - Personal information collection
  - Academic history (SSC, HSC)
  - University and program selection
  - Document upload support
  - Payment information
  
- **Application Tracking**
  - Real-time status updates
  - Application timeline visualization
  - Email notifications
  - Status: Pending → Under Review → Approved/Rejected
  - Admin remarks visibility
  - Statistics dashboard

#### 📊 Result Management
- **Result Viewing**
  - Search by roll number
  - Filter by exam type, year, class
  - Detailed grade sheets
  - GPA calculation
  - Subject-wise marks
  - Download as PDF

#### 📚 Digital Textbooks
- **NCTB Textbook Access**
  - Browse by class (1-12)
  - Filter by subject
  - Language selection (Bangla/English)
  - Online reading
  - Download for offline access

#### 🏛️ University Portal
- **University Explorer**
  - Browse universities
  - Program information
  - Admission requirements
  - Contact details
  - Campus information

#### 📰 News & Announcements
- **Educational News**
  - Latest updates
  - Admission news
  - Exam schedules
  - Results announcements
  - Educational policies

#### 🤖 AI Learning Assistant
- **Intelligent Support**
  - Answer academic questions
  - Study guidance
  - Learning resources
  - 24/7 availability

#### 👤 User Dashboard
- **Profile Management**
  - Update personal information
  - Change password
  - View application history
  - Track results

### Admin Portal Features

#### 📊 Analytics Dashboard
- **Real-time Statistics**
  - Total users count
  - Active applications
  - Published results
  - System activity
  - Data visualization charts
  - Trend analysis

#### 👥 User Management
- **Complete CRUD Operations**
  - View all users
  - Create new users
  - Edit user details
  - Delete users
  - Role management (Admin/User/Student)
  - User status (Active/Inactive)
  - Search and filter
  - Pagination

#### 📋 Admission Management
- **Application Processing**
  - View all applications
  - Filter by status
  - Detailed application view
  - Approve applications
  - Reject applications with remarks
  - Mark under review
  - Email notifications to applicants
  - Statistics overview
  - Search functionality

#### 📝 Result Management
- **Result Publication**
  - Upload results (bulk/individual)
  - Edit published results
  - Delete results
  - Result statistics
  - Filter and search
  - Grade calculation

#### 📢 Content Management
- **News & Content**
  - Create news articles
  - Edit content
  - Delete content
  - Publish/unpublish
  - Media upload
  - Rich text editor

#### ⚙️ Settings
- **System Configuration**
  - General settings
  - Email configuration
  - Notification settings
  - System preferences

---

## Installation & Setup

### Prerequisites

Before installing EduConnect, ensure you have:

- **Node.js** (v12.0.0 or higher) - [Download](https://nodejs.org/)
- **npm** (v6.0.0 or higher) - Comes with Node.js
- **MongoDB** (v4.0 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **Git** - [Download](https://git-scm.com/)
- **Code Editor** - VS Code recommended

### Installation Steps

#### 1. Clone the Repository

```bash
git clone https://github.com/mhzobaer26/Edu-Connect.git
cd EduConnect
```

#### 2. Install All Dependencies

```bash
# Install root dependencies
npm install

# Install all project dependencies (root, frontend, admin, backend)
npm run install:all
```

This will automatically install dependencies for:
- Root project
- Frontend (User Website)
- Admin Portal
- Backend API

#### 3. Set Up Environment Variables

##### Backend Configuration

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:

```env
# Server Configuration
PORT=5001
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/educonnect

# JWT Secrets
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# Frontend URLs
CLIENT_URL=http://localhost:3000
ADMIN_URL=http://localhost:3001

# Email Configuration (Optional for development)
EMAIL_SERVICE=gmail
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_specific_password

# Google OAuth (Optional)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:5001/api/auth/google/callback

# File Upload
MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads
```

##### Frontend Configuration

Create `frontend/.env` (if needed):

```env
VITE_API_URL=http://localhost:5001/api
VITE_GOOGLE_CLIENT_ID=your_google_client_id
```

##### Admin Configuration

Create `admin/.env` (if needed):

```env
VITE_API_URL=http://localhost:5001/api
```

#### 4. Start MongoDB

**Option A: Local MongoDB**
```bash
mongod
```

**Option B: MongoDB with Custom Path**
```bash
mongod --dbpath /path/to/your/data
```

**Option C: Docker MongoDB**
```bash
docker run -d -p 27017:27017 --name educonnect-mongo mongo:6.0
```

#### 5. Create Admin User (Optional)

```bash
cd backend
node createAdmin.js
```

This creates a default admin account:
- Email: `admin@educonnect.com`
- Password: `Admin@123`

**⚠️ Change the password after first login!**

---

## Running the Application

### Development Mode

#### Option 1: Run All Services Together (Recommended)

```bash
# From root directory
npm run start:all
```

This starts:
- **Backend API**: http://localhost:5001
- **Frontend**: http://localhost:3000
- **Admin Portal**: http://localhost:3001

#### Option 2: Run Services Individually

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

**Terminal 3 - Admin:**
```bash
cd admin
npm run dev
```

### Production Mode

#### Build All Applications

```bash
# From root directory
npm run build
```

#### Start Backend

```bash
cd backend
npm start
```

#### Serve Frontend & Admin

Use a web server like Nginx to serve the built files from:
- `frontend/dist/`
- `admin/dist/`

### Docker Deployment

```bash
# Build and start all containers
docker-compose up -d

# View logs
docker-compose logs -f

# Stop containers
docker-compose down
```

---

## Configuration

### Backend Configuration

#### Database Connection

Edit `backend/src/config/database.js`:

```javascript
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB Connected Successfully');
  } catch (error) {
    console.error('MongoDB Connection Error:', error);
    process.exit(1);
  }
};

module.exports = connectDB;
```

#### JWT Configuration

Edit `backend/src/config/jwt.js`:

```javascript
module.exports = {
  secret: process.env.JWT_SECRET,
  expiresIn: process.env.JWT_EXPIRE || '7d',
  refreshSecret: process.env.JWT_REFRESH_SECRET,
  refreshExpiresIn: '30d'
};
```

#### CORS Configuration

In `backend/src/app.js`:

```javascript
const cors = require('cors');

app.use(cors({
  origin: [
    process.env.CLIENT_URL,    // http://localhost:3000
    process.env.ADMIN_URL      // http://localhost:3001
  ],
  credentials: true
}));
```

### Frontend Configuration

#### API Base URL

Edit `frontend/src/services/api.js`:

```javascript
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
```

#### Vite Proxy (Development)

Edit `frontend/vite.config.js`:

```javascript
export default defineConfig({
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:5001',
        changeOrigin: true
      }
    }
  }
});
```

### Admin Configuration

Similar to frontend, but uses port 3001:

Edit `admin/vite.config.js`:

```javascript
export default defineConfig({
  server: {
    port: 3001,
    proxy: {
      '/api': {
        target: 'http://localhost:5001',
        changeOrigin: true
      }
    }
  }
});
```

---

## API Documentation

### Base URL

```
Development: http://localhost:5001/api
Production: https://api.educonnect.bd/api
```

### Authentication

Include JWT token in Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

### API Endpoints

#### Authentication (`/api/auth`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/auth/signup` | Register new user | No |
| POST | `/auth/signin` | Login user | No |
| POST | `/auth/google` | Google OAuth login | No |
| POST | `/auth/forgot-password` | Request password reset | No |
| POST | `/auth/reset-password` | Reset password | No |
| GET | `/auth/me` | Get current user | Yes |
| POST | `/auth/logout` | Logout user | Yes |

#### Users (`/api/users`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/users` | Get all users | Admin |
| GET | `/users/:id` | Get user by ID | Yes |
| PUT | `/users/:id` | Update user | Yes |
| DELETE | `/users/:id` | Delete user | Admin |

#### Admissions (`/api/admissions`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/admissions/applications` | Get all applications | Admin |
| POST | `/admissions/applications` | Submit application | Yes |
| GET | `/admissions/my-applications` | Get user's applications | Yes |
| GET | `/admissions/:id` | Get application by ID | Yes |
| PUT | `/admissions/:id` | Update application | Admin |
| DELETE | `/admissions/:id` | Delete application | Admin |
| PUT | `/admissions/:id/approve` | Approve application | Admin |
| PUT | `/admissions/:id/reject` | Reject application | Admin |
| PUT | `/admissions/:id/review` | Mark under review | Admin |

#### Results (`/api/results`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/results` | Get all results | No |
| POST | `/results` | Publish result | Admin |
| GET | `/results/search` | Search results | No |
| PUT | `/results/:id` | Update result | Admin |
| DELETE | `/results/:id` | Delete result | Admin |

#### Textbooks (`/api/textbooks`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/textbooks` | Get all textbooks | No |
| GET | `/textbooks/:id` | Get textbook by ID | No |
| POST | `/textbooks` | Upload textbook | Admin |
| PUT | `/textbooks/:id` | Update textbook | Admin |
| DELETE | `/textbooks/:id` | Delete textbook | Admin |

#### News (`/api/news`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/news` | Get all news | No |
| GET | `/news/:id` | Get news by ID | No |
| POST | `/news` | Create news | Admin |
| PUT | `/news/:id` | Update news | Admin |
| DELETE | `/news/:id` | Delete news | Admin |

### Request/Response Examples

#### Register User

**Request:**
```http
POST /api/auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "role": "student"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "64a7f8e9c1234567890abcde",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student"
  }
}
```

#### Submit Admission Application

**Request:**
```http
POST /api/admissions/applications
Authorization: Bearer <token>
Content-Type: application/json

{
  "fullName": "Jane Smith",
  "email": "jane@example.com",
  "phone": "01712345678",
  "dateOfBirth": "2000-01-15",
  "gender": "Female",
  "selectedUniversity": "University of Dhaka",
  "selectedProgram": "BSc in Computer Science",
  "sscBoard": "Dhaka",
  "sscYear": "2015",
  "sscGPA": "5.00",
  "hscBoard": "Dhaka",
  "hscYear": "2017",
  "hscGPA": "5.00"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Application submitted successfully",
  "application": {
    "_id": "64a7f9a0c1234567890abcdf",
    "applicationId": "APP-2025-001",
    "fullName": "Jane Smith",
    "status": "Pending",
    "createdAt": "2025-11-11T10:30:00.000Z"
  }
}
```

---

## Database Schema

### User Model

```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  password: String (hashed, required),
  role: String (enum: ['student', 'admin'], default: 'student'),
  phone: String,
  dateOfBirth: Date,
  address: String,
  isActive: Boolean (default: true),
  isEmailVerified: Boolean (default: false),
  googleId: String,
  profilePicture: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Admission Model

```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: 'User'),
  applicationId: String (unique, auto-generated),
  fullName: String (required),
  email: String (required),
  phone: String (required),
  dateOfBirth: Date,
  gender: String (enum: ['Male', 'Female', 'Other']),
  permanentAddress: String,
  presentAddress: String,
  selectedUniversity: String (required),
  selectedProgram: String (required),
  
  // Academic Information
  sscBoard: String,
  sscYear: String,
  sscGPA: String,
  hscBoard: String,
  hscYear: String,
  hscGPA: String,
  
  // Application Status
  status: String (enum: ['Pending', 'Under Review', 'Approved', 'Rejected'], default: 'Pending'),
  adminRemarks: String,
  approvedBy: ObjectId (ref: 'Admin'),
  approvedAt: Date,
  
  // Payment
  paymentStatus: String (enum: ['Pending', 'Completed', 'Failed']),
  totalFee: Number,
  
  createdAt: Date,
  updatedAt: Date
}
```

### Result Model

```javascript
{
  _id: ObjectId,
  studentId: String (required),
  studentName: String,
  rollNumber: String (required),
  registrationNumber: String,
  board: String,
  examType: String (enum: ['SSC', 'HSC', 'JSC']),
  year: String (required),
  class: String,
  
  // Subjects
  subjects: [{
    name: String,
    marks: Number,
    grade: String,
    gradePoint: Number
  }],
  
  // Overall
  totalMarks: Number,
  obtainedMarks: Number,
  gpa: Number,
  grade: String,
  result: String (enum: ['Passed', 'Failed']),
  
  publishedBy: ObjectId (ref: 'Admin'),
  publishedAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Textbook Model

```javascript
{
  _id: ObjectId,
  title: String (required),
  class: String (required),
  subject: String (required),
  language: String (enum: ['bangla', 'english'], default: 'bangla'),
  board: String,
  year: String,
  
  // File Information
  fileUrl: String,
  fileName: String,
  fileSize: Number,
  mimeType: String,
  
  // Metadata
  description: String,
  coverImage: String,
  pageCount: Number,
  publisher: String (default: 'NCTB'),
  
  isActive: Boolean (default: true),
  downloadCount: Number (default: 0),
  viewCount: Number (default: 0),
  
  uploadedBy: ObjectId (ref: 'Admin'),
  createdAt: Date,
  updatedAt: Date
}
```

### News Model

```javascript
{
  _id: ObjectId,
  title: String (required),
  content: String (required),
  category: String (enum: ['admission', 'result', 'exam', 'general']),
  excerpt: String,
  
  // Media
  featuredImage: String,
  images: [String],
  
  // Publishing
  status: String (enum: ['draft', 'published'], default: 'draft'),
  publishedAt: Date,
  author: ObjectId (ref: 'Admin'),
  
  // SEO
  slug: String (unique),
  tags: [String],
  
  viewCount: Number (default: 0),
  createdAt: Date,
  updatedAt: Date
}
```

---

## Security

### Security Features

1. **Authentication**
   - JWT token-based authentication
   - Token expiration (7 days default)
   - Secure password hashing (bcrypt)
   - Google OAuth integration

2. **Authorization**
   - Role-based access control (RBAC)
   - Route-level protection
   - Admin-only endpoints

3. **Data Protection**
   - Password hashing with salt rounds
   - Input validation and sanitization
   - XSS protection
   - SQL injection prevention (NoSQL)

4. **API Security**
   - CORS configuration
   - Rate limiting
   - Request size limits
   - Helmet.js security headers

5. **Environment Security**
   - Environment variables for secrets
   - .env files excluded from git
   - Secure session management

### Security Best Practices

**For Developers:**
- Never commit `.env` files
- Use strong JWT secrets (min 32 characters)
- Validate all user inputs
- Sanitize database queries
- Keep dependencies updated
- Use HTTPS in production

**For Deployment:**
- Change default admin password
- Use secure database credentials
- Enable firewall rules
- Regular security audits
- Monitor application logs
- Implement backup strategy

---

## Deployment

### Production Checklist

- [ ] Set `NODE_ENV=production`
- [ ] Use strong JWT secrets
- [ ] Configure production database
- [ ] Set up HTTPS/SSL
- [ ] Configure CORS for production URLs
- [ ] Enable rate limiting
- [ ] Set up logging and monitoring
- [ ] Configure email service
- [ ] Set up backups
- [ ] Update default credentials

### Deployment Options

#### Option 1: Traditional VPS (Ubuntu/Linux)

1. **Install Dependencies**
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install MongoDB
sudo apt install -y mongodb

# Install Nginx
sudo apt install -y nginx

# Install PM2
sudo npm install -g pm2
```

2. **Clone and Build**
```bash
git clone https://github.com/mhzobaer26/Edu-Connect.git
cd EduConnect
npm run install:all
npm run build
```

3. **Configure PM2**
```bash
# Start backend
cd backend
pm2 start src/server.js --name educonnect-api

# Save PM2 config
pm2 save
pm2 startup
```

4. **Configure Nginx**

Create `/etc/nginx/sites-available/educonnect`:

```nginx
# Frontend (User Website)
server {
    listen 80;
    server_name educonnect.bd;
    
    root /var/www/educonnect/frontend/dist;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    location /api {
        proxy_pass http://localhost:5001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# Admin Portal
server {
    listen 80;
    server_name admin.educonnect.bd;
    
    root /var/www/educonnect/admin/dist;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    location /api {
        proxy_pass http://localhost:5001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/educonnect /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

5. **SSL with Let's Encrypt**
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d educonnect.bd -d admin.educonnect.bd
```

#### Option 2: Docker Deployment

```bash
# Build and start
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

#### Option 3: Cloud Platforms

**Heroku:**
```bash
# Install Heroku CLI
# Login
heroku login

# Create apps
heroku create educonnect-api
heroku create educonnect-frontend
heroku create educonnect-admin

# Deploy
git push heroku master
```

**Vercel (Frontend & Admin):**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy frontend
cd frontend
vercel --prod

# Deploy admin
cd ../admin
vercel --prod
```

**Railway (Backend):**
- Connect GitHub repository
- Select backend folder
- Configure environment variables
- Deploy

---

## Testing

### Running Tests

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test

# Admin tests
cd admin
npm test
```

### Test Structure

```
backend/
└── tests/
    ├── auth.test.js
    ├── users.test.js
    ├── admissions.test.js
    └── results.test.js
```

---

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

### Quick Contribution Steps

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## Troubleshooting

### Common Issues

#### 1. Port Already in Use

**Error:** `Port 3000/3001/5001 is already in use`

**Solution:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3000 | xargs kill -9
```

#### 2. MongoDB Connection Failed

**Error:** `MongoNetworkError: connect ECONNREFUSED`

**Solutions:**
- Check if MongoDB is running
- Verify MONGODB_URI in `.env`
- Check firewall settings

#### 3. CORS Errors

**Error:** `Access-Control-Allow-Origin error`

**Solution:**
- Verify CORS configuration in `backend/src/app.js`
- Check `CLIENT_URL` and `ADMIN_URL` in `.env`

#### 4. JWT Token Errors

**Error:** `Invalid token` or `Token expired`

**Solutions:**
- Clear browser localStorage
- Check JWT_SECRET in `.env`
- Verify token expiration settings

#### 5. Build Errors

**Error:** `Module not found` or build fails

**Solutions:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear npm cache
npm cache clean --force

# Reinstall all dependencies
npm run install:all
```

### Getting Help

- **Documentation**: Read this file and other docs
- **Issues**: Check [GitHub Issues](https://github.com/mhzobaer26/Edu-Connect/issues)
- **Discussions**: Join [GitHub Discussions](https://github.com/mhzobaer26/Edu-Connect/discussions)
- **Email**: Contact developer@educonnect.bd

---

## License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

---

## Acknowledgments

- **NCTB** - National Curriculum and Textbook Board, Bangladesh
- **Education Boards** - For education standards and curriculum
- **Open Source Community** - For amazing tools and libraries
- **Contributors** - For making this project better

---

## Project Information

- **Version**: 1.0.0
- **Author**: EduConnect Team
- **Repository**: https://github.com/mhzobaer26/Edu-Connect
- **License**: MIT
- **Node.js**: ≥12.0.0
- **Last Updated**: November 11, 2025

---

**For detailed API documentation, see [docs/API.md](./docs/API.md)**

**For deployment guide, see [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md)**

**For setup guide, see [docs/SETUP.md](./docs/SETUP.md)**

---

*Made with ❤️ for Bangladesh's Education System*
