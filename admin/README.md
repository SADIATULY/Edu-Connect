# 👨‍💼 Admin Panel Application

> **Administrative Dashboard for EduConnect Platform**

Separate React application for administrators to manage the platform.

---

## 📂 Structure

```
admin/
├── src/
│   ├── components/       # Admin-specific components
│   │   ├── Dashboard/
│   │   ├── UserManagement/
│   │   ├── AdmissionManager/
│   │   ├── ResultManager/
│   │   └── ContentManager/
│   ├── pages/            # Admin pages
│   ├── services/         # Admin API services
│   ├── hooks/            # Custom hooks
│   ├── styles/           # Admin styling
│   └── utils/            # Utility functions
├── public/               # Static assets
└── package.json          # Dependencies
```

---

## 🚀 Commands

```bash
# Install dependencies
npm install

# Start development server (http://localhost:3001)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🛠️ Tech Stack

- **React** 18.2
- **Vite** 5.4
- **React Router** 6.20
- **Tailwind CSS** 3.4
- **Axios** 1.6
- **Chart.js** (for analytics)

---

## 📊 Key Features

### Dashboard
- System statistics
- User analytics
- Recent activities
- Performance charts

### User Management
- View all users
- Create/Edit/Delete users
- Role management
- User permissions

### Admission Manager
- View applications
- Approve/Reject applications
- Document verification
- Status tracking

### Result Manager
- Publish results
- Bulk upload
- Result editing
- Student performance tracking

### Content Manager
- News publishing
- Textbook management
- Announcements
- Category management

---

## 🔐 Admin Access

Only users with `role: 'admin'` can access this panel.

Default admin credentials (change after first login):
```
Email: admin@educonnect.bd
Password: admin123
```

---

## 🎨 Customization

### Theming
Edit `src/styles/admin-theme.css` for custom branding.

### Components
All admin components are in `src/components/` and can be customized.

---

## 🔗 Related

- [Frontend (User)](../frontend/README.md)
- [Backend API](../backend/README.md)
- [Main Documentation](../README.md)

---

© 2025 EduConnect
