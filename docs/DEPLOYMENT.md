# Deployment Guide

This guide provides instructions for deploying EduConnect to various environments.

## Prerequisites

- Node.js 16.x or higher
- MongoDB 4.0 or higher
- Git
- Domain name (for production)
- SSL certificate (for production)

## Environment Setup

### 1. Clone the Repository

```bash
git clone https://github.com/mhzobaer26/Edu-Connect.git
cd EduConnect
```

### 2. Configure Environment Variables

#### Server Configuration
```bash
cd server
cp .env.example .env
```

Edit `.env` with your production values:
- Set `NODE_ENV=production`
- Configure database connection
- Set strong JWT secrets
- Configure email service
- Set production CLIENT_URL

#### Client Configuration
```bash
cd client
```

Update `vite.config.js` with production API URL.

### 3. Install Dependencies

```bash
# Install server dependencies
cd server
npm install --production

# Install client dependencies
cd ../client
npm install
```

## Deployment Options

### Option 1: Traditional Server Deployment

#### Build the Client
```bash
cd client
npm run build
```

This creates a `dist` folder with optimized production files.

#### Configure Web Server (Nginx Example)

```nginx
server {
    listen 80;
    server_name educonnect.bd www.educonnect.bd;

    # Redirect HTTP to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name educonnect.bd www.educonnect.bd;

    ssl_certificate /path/to/certificate.crt;
    ssl_certificate_key /path/to/private.key;

    # Frontend
    location / {
        root /var/www/educonnect/client/dist;
        try_files $uri $uri/ /index.html;
    }

    # API Proxy
    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

#### Start the Server with PM2

```bash
# Install PM2 globally
npm install -g pm2

# Start the server
cd server
pm2 start src/server.js --name educonnect-api

# Save PM2 configuration
pm2 save

# Setup PM2 to start on system boot
pm2 startup
```

### Option 2: Docker Deployment

#### Using Docker Compose

```bash
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

#### Individual Docker Commands

```bash
# Build images
docker build -t educonnect-server ./server
docker build -t educonnect-client ./client

# Run MongoDB
docker run -d --name mongodb \
  -p 27017:27017 \
  -e MONGO_INITDB_ROOT_USERNAME=root \
  -e MONGO_INITDB_ROOT_PASSWORD=password \
  mongo:6.0

# Run Server
docker run -d --name educonnect-server \
  -p 5000:5000 \
  --link mongodb:mongodb \
  --env-file ./server/.env \
  educonnect-server

# Run Client
docker run -d --name educonnect-client \
  -p 3000:3000 \
  --link educonnect-server:api \
  educonnect-client
```

### Option 3: Cloud Platform Deployment

#### Heroku

```bash
# Install Heroku CLI
npm install -g heroku

# Login to Heroku
heroku login

# Create Heroku apps
heroku create educonnect-api
heroku create educonnect-client

# Add MongoDB addon
heroku addons:create mongolab:sandbox -a educonnect-api

# Set environment variables
heroku config:set NODE_ENV=production -a educonnect-api
heroku config:set JWT_SECRET=your_secret -a educonnect-api

# Deploy server
cd server
git init
heroku git:remote -a educonnect-api
git add .
git commit -m "Initial deployment"
git push heroku master

# Deploy client
cd ../client
git init
heroku git:remote -a educonnect-client
git add .
git commit -m "Initial deployment"
git push heroku master
```

#### AWS EC2

1. Launch an EC2 instance (Ubuntu recommended)
2. SSH into the instance
3. Install Node.js, MongoDB, and Nginx
4. Follow the Traditional Server Deployment steps
5. Configure security groups for ports 80, 443
6. Set up an Elastic IP for a static IP address

#### DigitalOcean

1. Create a Droplet (Ubuntu 20.04)
2. SSH into the droplet
3. Follow the Traditional Server Deployment steps
4. Configure firewall with `ufw`
5. Set up DNS records

#### Vercel (Client Only)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy client
cd client
vercel
```

#### Railway (Full Stack)

1. Connect your GitHub repository to Railway
2. Add MongoDB plugin
3. Configure environment variables
4. Deploy automatically on push

## Database Setup

### MongoDB Atlas (Cloud)

1. Create an account at mongodb.com/cloud/atlas
2. Create a new cluster
3. Add database user
4. Whitelist IP addresses
5. Get connection string
6. Update `DATABASE_URL` in `.env`

### Local MongoDB

```bash
# Install MongoDB
# Ubuntu
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod

# Enable on startup
sudo systemctl enable mongod
```

## SSL Certificate Setup

### Using Let's Encrypt (Free)

```bash
# Install Certbot
sudo apt-get install certbot python3-certbot-nginx

# Obtain certificate
sudo certbot --nginx -d educonnect.bd -d www.educonnect.bd

# Auto-renewal
sudo certbot renew --dry-run
```

## Monitoring and Maintenance

### PM2 Monitoring

```bash
# View running processes
pm2 list

# Monitor logs
pm2 logs educonnect-api

# Monitor metrics
pm2 monit

# Restart application
pm2 restart educonnect-api

# Reload with zero downtime
pm2 reload educonnect-api
```

### Database Backup

```bash
# Create backup
mongodump --uri="mongodb://localhost:27017/educonnect_db" --out=/backup/$(date +%Y%m%d)

# Restore backup
mongorestore --uri="mongodb://localhost:27017/educonnect_db" /backup/20250102
```

### Log Management

```bash
# Configure log rotation
sudo nano /etc/logrotate.d/educonnect

# Add configuration
/var/log/educonnect/*.log {
    daily
    rotate 14
    compress
    delaycompress
    notifempty
    create 0640 www-data www-data
    sharedscripts
}
```

## Performance Optimization

### Enable Caching

- Use Redis for session storage
- Implement API response caching
- Enable browser caching

### CDN Configuration

- Use CloudFlare or similar CDN
- Serve static assets from CDN
- Enable compression

### Database Optimization

- Create indexes for frequent queries
- Use connection pooling
- Implement query optimization

## Troubleshooting

### Server Won't Start

```bash
# Check logs
pm2 logs educonnect-api

# Check environment variables
cat .env

# Check port availability
sudo netstat -tlnp | grep :5000
```

### Database Connection Issues

```bash
# Check MongoDB status
sudo systemctl status mongod

# Test connection
mongo --eval "db.version()"
```

### Build Errors

```bash
# Clear cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## Security Checklist

- [ ] Change default passwords
- [ ] Use environment variables
- [ ] Enable HTTPS
- [ ] Configure firewall
- [ ] Set up rate limiting
- [ ] Regular security updates
- [ ] Database backup strategy
- [ ] Monitor error logs
- [ ] Implement logging
- [ ] Set up alerts

## Support

For deployment issues, contact: devops@educonnect.bd
