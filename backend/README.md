# ⚙️ Backend API Server

> **Express.js REST API for EduConnect Platform**

Node.js + Express.js backend server handling all API requests.

---

## 📂 Structure

```
backend/
├── src/
│   ├── controllers/      # Request handlers
│   ├── models/           # Database models (Mongoose)
│   ├── routes/           # API routes
│   ├── middleware/       # Custom middleware
│   ├── services/         # Business logic
│   ├── config/           # Configuration
│   └── utils/            # Utility functions
├── .env.example          # Environment variables template
└── package.json          # Dependencies
```

---

## 🚀 Commands

```bash
# Install dependencies
npm install

# Start development server with nodemon
npm run dev

# Start production server
npm start

# Run tests
npm test

# Run tests with coverage
npm test -- --coverage
```

---

## 🛠️ Tech Stack

- **Node.js** ≥12.0
- **Express** 4.17
- **MongoDB** + **Mongoose** 8.19
- **JWT** Authentication
- **Bcrypt** for password hashing
- **Multer** for file uploads
- **Nodemailer** for emails

---

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `PUT /api/users/change-password` - Change password

### Admin
- `GET /api/admin/dashboard` - Dashboard stats
- `GET /api/admin/users` - List all users
- `PUT /api/admin/users/:id` - Update user
- `DELETE /api/admin/users/:id` - Delete user

### Results
- `POST /api/results` - Publish result
- `GET /api/results` - Get all results
- `GET /api/results/:id` - Get specific result

### Admissions
- `POST /api/admissions` - Submit application
- `GET /api/admissions` - Get all applications
- `PUT /api/admissions/:id` - Update application

### News & Textbooks
- Similar CRUD operations

---

## 🔐 Environment Variables

Create a `.env` file with:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/educonnect
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

---

## 🗄️ Database Models

- **User** - User accounts
- **Student** - Student details
- **Admin** - Admin accounts
- **Admission** - Admission applications
- **Result** - Exam results
- **News** - News articles
- **Textbook** - Textbook information

---

## 🔗 Related

- [Frontend](../frontend/README.md)
- [Admin Panel](../admin/README.md)
- [Main Documentation](../README.md)

---

© 2025 EduConnect
