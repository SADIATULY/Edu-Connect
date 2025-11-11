# Security Policy

## Supported Versions

We release patches for security vulnerabilities. Which versions are eligible for receiving such patches depends on the CVSS v3.0 Rating:

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |
| < 1.0   | :x:                |

## Reporting a Vulnerability

Please report (suspected) security vulnerabilities to **security@educonnect.bd**. You will receive a response from us within 48 hours. If the issue is confirmed, we will release a patch as soon as possible depending on complexity.

### What to Include

- Type of issue (e.g. buffer overflow, SQL injection, cross-site scripting, etc.)
- Full paths of source file(s) related to the manifestation of the issue
- The location of the affected source code (tag/branch/commit or direct URL)
- Any special configuration required to reproduce the issue
- Step-by-step instructions to reproduce the issue
- Proof-of-concept or exploit code (if possible)
- Impact of the issue, including how an attacker might exploit it

### What to Expect

- We will acknowledge receipt of your vulnerability report
- We will confirm the vulnerability and determine its impact
- We will release a fix according to the complexity
- We will credit you for your discovery (if you wish)

## Security Best Practices

When using EduConnect, please follow these security best practices:

### For Developers
- Keep dependencies up to date
- Use environment variables for sensitive data
- Never commit `.env` files
- Use strong JWT secrets
- Implement rate limiting
- Validate all user inputs
- Sanitize database queries
- Use HTTPS in production

### For Deployment
- Change default passwords
- Use secure database credentials
- Enable firewall rules
- Keep server software updated
- Use SSL/TLS certificates
- Regular security audits
- Monitor logs for suspicious activity
- Backup data regularly

## Known Security Considerations

### Authentication
- JWT tokens are used for authentication
- Tokens expire after 7 days by default
- Implement refresh token rotation

### Authorization
- Role-based access control (RBAC) is implemented
- Check permissions on every request
- Admin routes are protected

### Data Protection
- Passwords are hashed using bcrypt
- Sensitive data should be encrypted
- Personal information follows GDPR guidelines

### API Security
- Rate limiting is implemented
- CORS is configured for trusted origins
- Input validation on all endpoints
- SQL injection prevention
- XSS protection

## Contact

For any security-related questions, contact: security@educonnect.bd
