# EduConnect - Development Setup Guide

This guide will help you set up the EduConnect project for local development.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Installation](#installation)
3. [Configuration](#configuration)
4. [Running the Application](#running-the-application)
5. [Project Structure](#project-structure)
6. [Available Scripts](#available-scripts)
7. [Common Issues](#common-issues)

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16.x or higher)
  - Download from [nodejs.org](https://nodejs.org/)
  - Verify installation: `node --version`

- **npm** (comes with Node.js)
  - Verify installation: `npm --version`

- **MongoDB** (v4.0 or higher)
  - Download from [mongodb.com](https://www.mongodb.com/try/download/community)
  - Or use MongoDB Atlas (cloud): [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
  - Verify installation: `mongod --version`

- **Git**
  - Download from [git-scm.com](https://git-scm.com/)
  - Verify installation: `git --version`

- **Code Editor** (recommended)
  - Visual Studio Code: [code.visualstudio.com](https://code.visualstudio.com/)

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/mhzobaer26/Edu-Connect.git
cd EduConnect
```

### 2. Install Dependencies

#### Install Root Dependencies
```bash
npm install
```

#### Install Server Dependencies
```bash
cd server
npm install
cd ..
```

#### Install Client Dependencies
```bash
cd client
npm install
cd ..
```

## Configuration

### 1. Server Configuration

Create a `.env` file in the `server` directory:

```bash
cd server
cp .env.example .env
```

Edit the `.env` file with your local settings:

```env
# Server Configuration
NODE_ENV=development
PORT=5000
API_PREFIX=/api/v1

# Database Configuration
DATABASE_URL=mongodb://localhost:27017/educonnect_db

# JWT Configuration
JWT_SECRET=your_development_jwt_secret_key_here
JWT_EXPIRE=7d
JWT_REFRESH_SECRET=your_development_refresh_token_key
JWT_REFRESH_EXPIRE=30d

# Email Configuration (optional for local development)
EMAIL_SERVICE=smtp
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_FROM=noreply@educonnect.local

# Frontend URL
CLIENT_URL=http://localhost:3000

# File Upload
MAX_FILE_SIZE=10485760
ALLOWED_FILE_TYPES=pdf,doc,docx,jpg,jpeg,png
```

### 2. Client Configuration (Optional)

The client uses Vite and automatically reads from environment variables.

Create `.env` in the `client` directory if needed:

```env
VITE_API_URL=http://localhost:5000/api/v1
```

### 3. Database Setup

#### Option A: Local MongoDB

1. Start MongoDB:
   ```bash
   # Windows
   net start MongoDB

   # macOS/Linux
   sudo systemctl start mongod
   ```

2. Verify MongoDB is running:
   ```bash
   mongo --eval "db.version()"
   ```

#### Option B: MongoDB Atlas (Cloud)

1. Create account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (Free tier available)
3. Add database user
4. Whitelist your IP address (or use 0.0.0.0/0 for development)
5. Get connection string
6. Update `DATABASE_URL` in `server/.env`

Example MongoDB Atlas connection string:
```
DATABASE_URL=mongodb+srv://username:password@cluster.mongodb.net/educonnect_db
```

### 4. Run Database Migrations (if needed)

```bash
cd server
# Run migration scripts if available
# npm run migrate
```

## Running the Application

### Development Mode

You have several options for running the application in development mode:

#### Option 1: Run Both Server and Client Simultaneously

Open two terminal windows:

**Terminal 1 - Server:**
```bash
cd server
npm run dev
```
Server will start at: http://localhost:5000

**Terminal 2 - Client:**
```bash
cd client
npm run dev
```
Client will start at: http://localhost:3000

#### Option 2: Using Scripts (if configured)

From the root directory:
```bash
# This assumes you have concurrently configured in root package.json
npm run dev
```

### Production Mode

#### Build the Client
```bash
cd client
npm run build
```

#### Start the Server
```bash
cd server
npm start
```

## Project Structure

```
EduConnect/
├── client/                 # React Frontend
│   ├── public/            # Static files
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── admin/    # Admin-specific components
│   │   │   ├── auth/     # Authentication components
│   │   │   ├── common/   # Shared components
│   │   │   └── user/     # User-specific components
│   │   ├── context/      # React Context (state management)
│   │   ├── hooks/        # Custom React hooks
│   │   ├── pages/        # Page components
│   │   ├── services/     # API service functions
│   │   ├── styles/       # CSS files
│   │   └── utils/        # Utility functions
│   ├── .eslintrc.json    # ESLint configuration
│   ├── package.json      # Client dependencies
│   ├── tailwind.config.js # Tailwind CSS configuration
│   └── vite.config.js    # Vite configuration
│
├── server/                # Express Backend
│   ├── src/
│   │   ├── config/       # Configuration files
│   │   ├── controllers/  # Request handlers
│   │   ├── middleware/   # Express middleware
│   │   ├── models/       # Database models (Mongoose)
│   │   ├── routes/       # API routes
│   │   ├── services/     # Business logic
│   │   └── utils/        # Utility functions
│   ├── .env.example      # Environment variables template
│   ├── .eslintrc.json    # ESLint configuration
│   └── package.json      # Server dependencies
│
├── database/             # Database scripts
│   └── migrations/       # SQL migrations (if using SQL)
│
├── docs/                 # Documentation
│   ├── API.md           # API documentation
│   └── DEPLOYMENT.md    # Deployment guide
│
├── .github/             # GitHub configuration
│   └── workflows/       # CI/CD workflows
│
├── .gitignore          # Git ignore rules
├── .env.example        # Root environment template
├── CHANGELOG.md        # Version history
├── CONTRIBUTING.md     # Contribution guidelines
├── LICENSE             # License file
├── README.md           # Main documentation
└── docker-compose.yml  # Docker configuration
```

## Available Scripts

### Root Directory

```bash
npm start              # Start the application (if configured)
npm run dev           # Run in development mode (if configured)
```

### Server Directory

```bash
npm start             # Start server in production mode
npm run dev           # Start server with nodemon (auto-reload)
npm test              # Run tests
npm run lint          # Run ESLint
```

### Client Directory

```bash
npm run dev           # Start development server
npm run build         # Build for production
npm run preview       # Preview production build
npm run lint          # Run ESLint
```

## Common Issues

### Issue: MongoDB Connection Error

**Error:** `MongoServerError: connection refused`

**Solution:**
1. Check if MongoDB is running:
   ```bash
   # Windows
   net start MongoDB
   
   # macOS/Linux
   sudo systemctl status mongod
   ```
2. Verify `DATABASE_URL` in `server/.env`

### Issue: Port Already in Use

**Error:** `Error: listen EADDRINUSE: address already in use :::5000`

**Solution:**
1. Find the process using the port:
   ```bash
   # Windows
   netstat -ano | findstr :5000
   
   # macOS/Linux
   lsof -i :5000
   ```
2. Kill the process or change the port in `.env`

### Issue: Cannot Find Module

**Error:** `Error: Cannot find module 'express'`

**Solution:**
```bash
cd server
rm -rf node_modules package-lock.json
npm install
```

### Issue: CORS Error

**Error:** `Access to XMLHttpRequest has been blocked by CORS policy`

**Solution:**
1. Check `CLIENT_URL` in `server/.env`
2. Ensure it matches your frontend URL (usually `http://localhost:3000`)

### Issue: JWT Verification Failed

**Error:** `JsonWebTokenError: invalid signature`

**Solution:**
1. Clear browser cookies/localStorage
2. Verify `JWT_SECRET` in `server/.env` hasn't changed
3. Log out and log in again

## Next Steps

1. **Read the Documentation**
   - Check `docs/API.md` for API endpoints
   - Review `CONTRIBUTING.md` for contribution guidelines

2. **Explore the Codebase**
   - Start with `client/src/App.jsx`
   - Check `server/src/server.js`

3. **Test the Features**
   - Create a user account
   - Login to the dashboard
   - Test admin features (if admin account)

4. **Start Developing**
   - Create a new branch: `git checkout -b feature/your-feature`
   - Make your changes
   - Test thoroughly
   - Submit a pull request

## Getting Help

- **Documentation:** Check the `docs/` folder
- **Issues:** [GitHub Issues](https://github.com/mhzobaer26/Edu-Connect/issues)
- **Email:** support@educonnect.bd

## Recommended VS Code Extensions

Install these extensions for better development experience:

- ESLint
- Prettier
- Tailwind CSS IntelliSense
- ES7+ React/Redux/React-Native snippets
- MongoDB for VS Code
- GitLens

Happy Coding! 🚀
