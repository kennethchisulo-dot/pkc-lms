# Railway Deployment Guide for PKC-LMS

## 🚀 QUICK START DEPLOYMENT

### STEP 1: Login to Railway

```bash
railway login
```

This will open a browser window to authenticate with your Railway account.
- If you don't have an account, go to https://railway.app and sign up

### STEP 2: Navigate to Project Directory

```bash
cd C:\Users\kenneth.chisulo\tracker\pkc-lms
```

### STEP 3: Initialize Railway Project

```bash
railway init
```

When prompted:
- **Create a new project:** Yes
- **Project name:** `pkc-lms`
- **Environment:** Choose your preferred (staging/production)

### STEP 4: Link Database Service

```bash
# Create a PostgreSQL database
railway add

# Select: PostgreSQL
# (Follow prompts to set it up)
```

### STEP 5: Set Environment Variables

```bash
# After creating the database, you can set environment variables:
railway variables set NODE_ENV production
railway variables set JWT_SECRET your-secret-key-here-change-this
railway variables set CORS_ORIGIN https://your-domain.com
railway variables set LOG_LEVEL info

# Optional - for Redis (caching):
railway add  # and select Redis
```

### STEP 6: Deploy Backend

```bash
# Navigate to backend directory
cd apps/backend

# Deploy to Railway
railway service add
# Select the backend service when prompted

# Deploy
railway up

# View logs
railway logs
```

### STEP 7: Deploy Frontend

```bash
# Navigate to frontend directory
cd ../frontend

# Set the API URL to point to your Railway backend
railway variables set NEXT_PUBLIC_API_URL https://your-backend-domain.up.railway.app/api/v1

# Add frontend service
railway service add

# Deploy
railway up

# View logs
railway logs
```

### STEP 8: Configure Custom Domains

```bash
# For Backend API
railway domain create --service backend api.your-domain.com

# For Frontend
railway domain create --service frontend your-domain.com

# Or use Railway's provided domains:
# - Your backend will be available at: <backend-id>.up.railway.app
# - Your frontend will be available at: <frontend-id>.up.railway.app
```

---

## 📋 ENVIRONMENT VARIABLES CHECKLIST

### Backend Required Variables
```
NODE_ENV=production
DATABASE_URL=postgres://user:password@host:port/dbname
JWT_SECRET=your-jwt-secret-key
JWT_EXPIRATION=24h
REFRESH_TOKEN_EXPIRATION=7d
CORS_ORIGIN=https://your-frontend-domain.com
BACKEND_URL=https://api.your-domain.com
BACKEND_PORT=3001
LOG_LEVEL=info
```

### Backend Optional Variables
```
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=
CACHE_TTL=3600
SHOW_SWAGGER_UI=true
```

### Frontend Required Variables
```
NEXT_PUBLIC_API_URL=https://api.your-domain.com/api/v1
```

---

## 🔧 Dockerfile Configuration (If Needed)

### Backend Dockerfile

Create `apps/backend/Dockerfile`:

```dockerfile
# Build stage
FROM node:20-alpine as builder
WORKDIR /app

# Copy package files
COPY package*.json ./
COPY apps/backend/package*.json ./apps/backend/
COPY prisma ./prisma/

# Install dependencies
RUN npm install --production

# Build application
RUN npm run build

# Runtime stage
FROM node:20-alpine
WORKDIR /app

# Copy production dependencies
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/apps/backend/dist ./dist
COPY --from=builder /app/prisma ./prisma

# Start application
EXPOSE 3001
CMD ["node", "dist/main.js"]
```

### Frontend Dockerfile

Create `apps/frontend/Dockerfile`:

```dockerfile
# Build stage
FROM node:20-alpine as builder
WORKDIR /app

# Copy package files
COPY package*.json ./
COPY apps/frontend/package*.json ./apps/frontend/

# Install dependencies
RUN npm install

# Build application
RUN npm run build

# Runtime stage
FROM node:20-alpine
WORKDIR /app

# Copy production files
COPY --from=builder /app/apps/frontend/.next ./apps/frontend/.next
COPY --from=builder /app/apps/frontend/public ./apps/frontend/public
COPY --from=builder /app/apps/frontend/node_modules ./apps/frontend/node_modules
COPY --from=builder /app/apps/frontend/package*.json ./apps/frontend/

EXPOSE 3000
CMD ["npm", "--prefix", "apps/frontend", "start"]
```

---

## 🗄️ Database Setup

### Create PostgreSQL Database

1. After adding PostgreSQL service, Railway will provide:
   - **DATABASE_URL** - Full connection string
   - **POSTGRES_PASSWORD** - Database password
   - **POSTGRES_USER** - Database user (usually `postgres`)
   - **POSTGRES_DB** - Database name

2. Run migrations automatically:

```bash
# Railway will run this automatically on deployment
# But you can also run manually:
railway run npx prisma migrate deploy
```

### Seed Database with Test Users

```bash
# After deployment, seed the database:
railway run node create-additional-users.js
```

---

## 📊 Deployment Monitoring

### View Logs

```bash
# Backend logs
railway logs --service backend --follow

# Frontend logs
railway logs --service frontend --follow

# Database logs
railway logs --service postgres --follow
```

### Check Service Status

```bash
# List all services
railway services

# Get service details
railway status
```

### View Metrics

```bash
# CPU and Memory usage
railway logs --service backend --tail 100
```

---

## 🔐 Security Checklist

- [ ] Generate secure JWT_SECRET (use: `openssl rand -base64 32`)
- [ ] Enable SSL/TLS on custom domains
- [ ] Configure CORS properly with your domain
- [ ] Set up environment variables in Railway dashboard
- [ ] Review firewall/network policies
- [ ] Enable database backups
- [ ] Set up monitoring and alerts
- [ ] Configure logging and error tracking

---

## 🚨 Troubleshooting

### Build Fails

```bash
# Check logs
railway logs --follow

# Rebuild
railway build --force
```

### Database Connection Error

```bash
# Verify DATABASE_URL is set correctly
railway variables

# Test connection
railway run psql $DATABASE_URL -c "SELECT 1"
```

### Environment Variables Not Found

```bash
# List all variables
railway variables

# Set missing variable
railway variables set KEY value

# Restart services
railway redeploy
```

### Domain Not Resolving

```bash
# Wait 5-10 minutes for DNS propagation
# Check domain configuration in Railway dashboard
# Verify DNS records are pointing to Railway
```

---

## 📈 Performance Tips

1. **Use Railway's built-in PostgreSQL** - faster than external databases
2. **Enable Redis caching** - for better performance
3. **Use CDN for static assets** - configure in Railway
4. **Monitor resource usage** - scale up if needed
5. **Enable automatic backups** - in Railway dashboard

---

## 🎯 Deployment Workflow Summary

1. **Login:** `railway login`
2. **Initialize:** `railway init`
3. **Add Database:** `railway add` (PostgreSQL)
4. **Set Variables:** `railway variables set ...`
5. **Deploy Backend:** `cd apps/backend && railway up`
6. **Deploy Frontend:** `cd apps/frontend && railway up`
7. **Configure Domain:** `railway domain create`
8. **Seed Data:** `railway run node create-additional-users.js`
9. **Monitor:** `railway logs --follow`

---

## 🔗 Useful Links

- **Railway Dashboard:** https://railway.app/dashboard
- **Railway Documentation:** https://docs.railway.app
- **Railway CLI Documentation:** https://docs.railway.app/cli
- **Environment Variables Reference:** https://docs.railway.app/deploy/environment-variables

---

## 📱 After Deployment

Once deployed, you'll have:

- **Backend API:** Available at your configured domain/IP
- **Frontend:** Available at your configured domain/IP  
- **Database:** PostgreSQL running on Railway
- **Logs:** Available in Railway dashboard
- **Metrics:** CPU, Memory, and Network visible in dashboard

---

## ✅ Post-Deployment Checklist

- [ ] Backend API is responding
- [ ] Frontend is loading
- [ ] Database is connected
- [ ] Test users can log in
- [ ] SSL/TLS certificate is valid
- [ ] Custom domain is working
- [ ] Logs are being captured
- [ ] Backups are enabled
- [ ] Monitoring is configured
- [ ] Error tracking is set up

---

## 🎉 Congratulations!

Your PKC-LMS system is now live on Railway! 🚀

**Access Points:**
- **Frontend:** https://your-domain.com
- **API:** https://api.your-domain.com/api/v1
- **API Docs:** https://api.your-domain.com/api/docs
- **Dashboard:** https://your-domain.com/dashboard

**Default Test Users:**
- admin@pkclegalpractitioners.com (Test@1234)
- lawyer1@pkclegalpractitioners.com (Test@1234)
- lawyer2@pkclegalpractitioners.com (Test@1234)
- paralegal@pkclegalpractitioners.com (Test@1234)
- admin2@pkclegalpractitioners.com (Test@1234)

---

## 📞 Support

For issues:
1. Check Railway logs: `railway logs --follow`
2. Verify environment variables are set
3. Check database connection string
4. Review Railway documentation: https://docs.railway.app

Good luck! 🚀
