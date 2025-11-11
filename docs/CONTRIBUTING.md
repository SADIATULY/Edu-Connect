# 🤝 Contributing to EduConnect

<div align="center">

[![Contributors](https://img.shields.io/github/contributors/mhzobaer26/Edu-Connect)](https://github.com/mhzobaer26/Edu-Connect/graphs/contributors)
[![Issues](https://img.shields.io/github/issues/mhzobaer26/Edu-Connect)](https://github.com/mhzobaer26/Edu-Connect/issues)
[![Pull Requests](https://img.shields.io/github/issues-pr/mhzobaer26/Edu-Connect)](https://github.com/mhzobaer26/Edu-Connect/pulls)

**Thank you for considering contributing to EduConnect! 🎉**

*It's people like you that make EduConnect a great tool for the education community.*

</div>

---

## 📑 Table of Contents

- [Code of Conduct](#-code-of-conduct)
- [How Can I Contribute?](#-how-can-i-contribute)
- [Development Setup](#-development-setup)
- [Coding Standards](#-coding-standards)
- [Commit Guidelines](#-commit-guidelines)
- [Pull Request Process](#-pull-request-process)
- [Project Structure](#-project-structure)

---

## 📜 Code of Conduct

By participating in this project, you agree to:

- ✅ Be respectful and inclusive
- ✅ Welcome newcomers and beginners
- ✅ Accept constructive criticism gracefully
- ✅ Focus on what's best for the community
- ✅ Show empathy towards other contributors

**Unacceptable behavior includes:**
- ❌ Harassment or discriminatory language
- ❌ Trolling or insulting comments
- ❌ Personal or political attacks
- ❌ Publishing others' private information

---

## 🎯 How Can I Contribute?

### 🐛 Reporting Bugs

Before creating bug reports, please:
1. **Search existing issues** to avoid duplicates
2. **Check the troubleshooting guide** in documentation
3. **Verify the bug** in the latest version

**Creating a Bug Report:**

Use this template:

```markdown
**Bug Description:**
A clear description of what the bug is.

**To Reproduce:**
Steps to reproduce the behavior:
1. Go to '...'
2. Click on '...'
3. Scroll down to '...'
4. See error

**Expected Behavior:**
What you expected to happen.

**Screenshots:**
If applicable, add screenshots.

**Environment:**
- OS: [e.g., Windows 11]
- Browser: [e.g., Chrome 98]
- Node Version: [e.g., 16.14.0]
- Project Version: [e.g., 1.0.0]

**Additional Context:**
Any other relevant information.
```

### 💡 Suggesting Enhancements

Enhancement suggestions are welcome! Please include:

- **Clear title** - Descriptive and concise
- **Detailed description** - What and why
- **Use cases** - When would this be useful?
- **Mockups/Examples** - Visual aids if applicable
- **Alternatives** - What other solutions did you consider?

**Example:**

```markdown
**Feature Request: Dark Mode**

**Description:**
Add a dark mode toggle to reduce eye strain during night-time use.

**Use Case:**
Students studying late at night would benefit from reduced screen brightness.

**Mockup:**
[Attach image/screenshot]

**Implementation Idea:**
- Use Context API for theme management
- Store preference in localStorage
- Toggle button in header
```

### 🔧 Your First Code Contribution

Unsure where to start? Look for issues labeled:
- `good first issue` - Simple tasks perfect for beginners
- `help wanted` - Issues that need attention
- `beginner friendly` - Great for new contributors

---

## 🚀 Development Setup

### Prerequisites

- **Node.js** (v12.0.0 or higher)
- **MongoDB** (v4.0 or higher)
- **Git**
- **VS Code** (recommended)

### Step-by-Step Setup

#### 1. Fork & Clone

```bash
# Fork the repository on GitHub
# Then clone your fork
git clone https://github.com/YOUR_USERNAME/Edu-Connect.git
cd Edu-Connect
```

#### 2. Add Upstream Remote

```bash
# Add the original repository as upstream
git remote add upstream https://github.com/mhzobaer26/Edu-Connect.git

# Verify remotes
git remote -v
```

#### 3. Install Dependencies

```bash
# Install root dependencies
npm install

# Install client dependencies
cd client
npm install
cd ..

# Install server dependencies
cd server
npm install
cd ..
```

#### 4. Environment Setup

```bash
# Root .env
cp .env.example .env

# Server .env
cd server
cp .env.example .env
# Edit with your MongoDB URI, JWT secret, etc.
cd ..

# Client .env
cd client
cp .env.example .env
# Edit with your API URL
cd ..
```

#### 5. Start MongoDB

```powershell
# Windows
net start MongoDB

# Verify it's running
mongosh
```

#### 6. Run Development Servers

```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm run dev
```

#### 7. Verify Setup

- Frontend: http://localhost:3000
- Backend: http://localhost:5000/api

---

## 📝 Coding Standards

### JavaScript/React Style Guide

#### Naming Conventions

```javascript
// Variables & Functions: camelCase
const userData = {};
function getUserProfile() {}

// Constants: UPPER_SNAKE_CASE
const API_BASE_URL = 'http://localhost:5000';
const MAX_FILE_SIZE = 5242880;

// Components: PascalCase
const UserProfile = () => {};
const AdminDashboard = () => {};

// Files: 
// - Components: PascalCase (UserProfile.jsx)
// - Utils: camelCase (helpers.js)
// - Constants: camelCase (constants.js)
```

#### Code Structure

```javascript
// 1. Imports
import React, { useState, useEffect } from 'react';
import axios from 'axios';

// 2. Constants
const API_URL = '/api/users';

// 3. Component
const UserProfile = ({ userId }) => {
  // 4. State
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 5. Effects
  useEffect(() => {
    fetchUser();
  }, [userId]);

  // 6. Functions
  const fetchUser = async () => {
    try {
      const response = await axios.get(`${API_URL}/${userId}`);
      setUser(response.data);
    } catch (error) {
      console.error('Error fetching user:', error);
    } finally {
      setLoading(false);
    }
  };

  // 7. Render
  return (
    <div>
      {/* JSX */}
    </div>
  );
};

// 8. Export
export default UserProfile;
```

#### Best Practices

```javascript
// ✅ DO: Use meaningful names
const isUserLoggedIn = true;
const userList = [];

// ❌ DON'T: Use abbreviations
const isUsrLog = true;
const usrLst = [];

// ✅ DO: Use destructuring
const { name, email } = user;

// ❌ DON'T: Access nested properties repeatedly
const userName = user.name;
const userEmail = user.email;

// ✅ DO: Use async/await
const fetchData = async () => {
  try {
    const response = await axios.get('/api/data');
    return response.data;
  } catch (error) {
    console.error(error);
  }
};

// ❌ DON'T: Use nested promises
const fetchData = () => {
  axios.get('/api/data')
    .then(response => {
      return response.data;
    })
    .catch(error => {
      console.error(error);
    });
};
```

### Backend Style Guide

```javascript
// Controller Example
const getUsers = async (req, res, next) => {
  try {
    // 1. Validate input
    const { page = 1, limit = 10 } = req.query;

    // 2. Business logic
    const users = await User.find()
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .select('-password');

    // 3. Response
    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    next(error);
  }
};
```

### CSS/Tailwind Standards

```jsx
// ✅ DO: Use Tailwind utilities
<div className="flex items-center justify-between p-4 bg-blue-500">

// ✅ DO: Group related classes
<div className="
  flex items-center justify-center
  w-full h-screen
  bg-gradient-to-r from-blue-500 to-purple-600
  text-white font-bold
">

// ✅ DO: Use responsive prefixes
<div className="w-full md:w-1/2 lg:w-1/3">
```

---

## 📋 Commit Guidelines

We follow [Conventional Commits](https://www.conventionalcommits.org/) specification.

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

| Type | Description | Example |
|------|-------------|---------|
| `feat` | New feature | `feat(auth): add login functionality` |
| `fix` | Bug fix | `fix(dashboard): resolve chart rendering issue` |
| `docs` | Documentation | `docs(readme): update installation steps` |
| `style` | Code style | `style(button): format code with prettier` |
| `refactor` | Code refactoring | `refactor(api): simplify error handling` |
| `test` | Adding tests | `test(auth): add login test cases` |
| `chore` | Maintenance | `chore(deps): update dependencies` |
| `perf` | Performance | `perf(query): optimize database query` |

### Examples

```bash
# Simple commit
git commit -m "feat: add user registration"

# Commit with scope
git commit -m "fix(login): resolve token expiration issue"

# Commit with body
git commit -m "feat(dashboard): add analytics chart

- Add chart.js integration
- Create reusable chart component
- Add sample data visualization"

# Breaking change
git commit -m "feat(api)!: change authentication endpoint

BREAKING CHANGE: /auth/login moved to /api/v2/auth/login"
```

---

## 🔀 Pull Request Process

### Before Creating a PR

1. ✅ Update your fork with upstream changes
2. ✅ Create a feature branch
3. ✅ Make your changes
4. ✅ Write/update tests
5. ✅ Ensure tests pass
6. ✅ Run linter
7. ✅ Update documentation
8. ✅ Commit with proper messages

### Creating a Pull Request

#### 1. Sync with Upstream

```bash
# Fetch upstream changes
git fetch upstream

# Merge into your local master
git checkout master
git merge upstream/master

# Push to your fork
git push origin master
```

#### 2. Create Feature Branch

```bash
# Create and switch to new branch
git checkout -b feature/amazing-feature

# Or for bug fix
git checkout -b fix/bug-description
```

#### 3. Make Changes

```bash
# Make your changes
# ...

# Stage changes
git add .

# Commit with conventional format
git commit -m "feat: add amazing feature"
```

#### 4. Push to Your Fork

```bash
git push origin feature/amazing-feature
```

#### 5. Create Pull Request on GitHub

Use this template:

```markdown
## Description
Brief description of what this PR does.

## Type of Change
- [ ] Bug fix (non-breaking change which fixes an issue)
- [ ] New feature (non-breaking change which adds functionality)
- [ ] Breaking change (fix or feature that would cause existing functionality to not work as expected)
- [ ] Documentation update

## Changes Made
- Change 1
- Change 2
- Change 3

## Screenshots (if applicable)
[Add screenshots]

## Testing
- [ ] I have tested this code locally
- [ ] I have added tests that prove my fix is effective or that my feature works
- [ ] New and existing unit tests pass locally with my changes

## Checklist
- [ ] My code follows the style guidelines of this project
- [ ] I have performed a self-review of my own code
- [ ] I have commented my code, particularly in hard-to-understand areas
- [ ] I have made corresponding changes to the documentation
- [ ] My changes generate no new warnings
- [ ] I have added tests that prove my fix is effective or that my feature works
- [ ] New and existing unit tests pass locally with my changes

## Related Issues
Closes #(issue number)
```

### PR Review Process

1. **Automated Checks** - GitHub Actions will run tests
2. **Code Review** - Maintainers will review your code
3. **Requested Changes** - Address any feedback
4. **Approval** - Once approved, your PR will be merged
5. **Celebration** - You're now a contributor! 🎉

---

## 📂 Project Structure

Understanding the project structure helps you know where to make changes:

```
client/src/
├── components/    # Add new components here
│   ├── admin/     # Admin-specific
│   ├── user/      # User-specific
│   └── common/    # Shared components
├── pages/         # Add new pages here
├── services/      # Add new API services here
└── utils/         # Add utility functions here

server/src/
├── controllers/   # Add request handlers here
├── models/        # Add database models here
├── routes/        # Add API routes here
├── middleware/    # Add middleware here
└── services/      # Add business logic here
```

For detailed structure, see [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)

---

## 🧪 Testing Guidelines

### Writing Tests

```javascript
// Example: User authentication test
describe('User Authentication', () => {
  it('should register a new user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
      });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('token');
  });
});
```

### Running Tests

```bash
cd server
npm test              # Run all tests
npm test -- --watch   # Run in watch mode
npm test -- --coverage # Run with coverage
```

---

## 💬 Getting Help

Need help? Here's how to get it:

1. **📚 Documentation** - Check [README.md](README.md), [ARCHITECTURE.md](ARCHITECTURE.md)
2. **❓ Discussions** - Use GitHub Discussions for questions
3. **💬 Issues** - Create an issue for bugs or features
4. **📧 Email** - Contact maintainers at support@educonnect.bd

---

## 🎖️ Recognition

All contributors will be:
- ✨ Added to Contributors list
- 🏆 Recognized in release notes
- 💖 Thanked in the community

---

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

<div align="center">

**Thank you for contributing to EduConnect! 🎉**

Every contribution, no matter how small, makes a difference.

[Back to README](README.md) • [Project Structure](PROJECT_STRUCTURE.md) • [Quick Reference](QUICK_REFERENCE.md)

</div>
   ```
3. Create a `.env` file based on `.env.example`
4. Start the development servers

### Coding Standards

#### JavaScript/React
- Use ES6+ features
- Follow the existing code style
- Use meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused

#### Git Commit Messages
- Use the present tense ("Add feature" not "Added feature")
- Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
- Limit the first line to 72 characters
- Reference issues and pull requests after the first line

Example:
```
Add user authentication feature

- Implement JWT authentication
- Add login and register endpoints
- Create auth middleware
- Add tests for auth flow

Fixes #123
```

### Branch Naming Convention

- `feature/` - New features
- `bugfix/` - Bug fixes
- `hotfix/` - Urgent fixes for production
- `docs/` - Documentation changes
- `refactor/` - Code refactoring
- `test/` - Adding or updating tests

Example: `feature/add-result-filtering`

### Testing

- Write unit tests for new features
- Ensure all tests pass before submitting PR
- Aim for high code coverage
- Test edge cases

### Code Review Process

1. At least one maintainer must approve the PR
2. All CI checks must pass
3. Code must follow project standards
4. Documentation must be updated if needed

## Project Structure Guidelines

### Frontend (client/)
- Place reusable components in `components/`
- Page components go in `pages/`
- Keep business logic in `services/`
- Use custom hooks in `hooks/`
- Style with Tailwind CSS utilities

### Backend (server/)
- Controllers handle request/response
- Models define data structure
- Services contain business logic
- Middleware for cross-cutting concerns
- Routes define API endpoints

## Additional Notes

### Issue and Pull Request Labels

- `bug` - Something isn't working
- `enhancement` - New feature or request
- `documentation` - Documentation improvements
- `good first issue` - Good for newcomers
- `help wanted` - Extra attention needed
- `priority: high` - High priority issue
- `priority: low` - Low priority issue

## Questions?

Feel free to open an issue with your question or contact the maintainers directly.

## Recognition

Contributors will be recognized in our README and release notes.

Thank you for your contributions! 🎉
