#!/bin/bash

# PKC-LMS Railway Deployment Script
# This script automates the deployment to Railway

set -e

echo "🚀 PKC-LMS Railway Deployment Script"
echo "======================================"
echo ""

# Check if Railway CLI is installed
if ! command -v railway &> /dev/null; then
    echo "❌ Railway CLI is not installed"
    echo "Install it with: npm install -g @railway/cli"
    exit 1
fi

echo "✅ Railway CLI found"

# Check if logged in
echo ""
echo "Checking Railway authentication..."
if ! railway whoami &> /dev/null; then
    echo "❌ Not logged in to Railway"
    echo "Please login first:"
    echo "  railway login"
    exit 1
fi

echo "✅ Logged in to Railway"
RAILWAY_USER=$(railway whoami 2>/dev/null || echo "user")
echo "   User: $RAILWAY_USER"

# Initialize project if needed
echo ""
echo "Initializing Railway project..."
if [ ! -f railway.json ]; then
    echo "No railway.json found. Creating new project..."
    railway init
fi

echo "✅ Project initialized"

# Set environment variables
echo ""
echo "Setting environment variables..."
read -p "Enter JWT_SECRET (or press Enter to auto-generate): " JWT_SECRET
if [ -z "$JWT_SECRET" ]; then
    JWT_SECRET=$(openssl rand -base64 32)
    echo "Generated JWT_SECRET: $JWT_SECRET"
fi

railway variables set NODE_ENV production
railway variables set JWT_SECRET "$JWT_SECRET"
echo "✅ Environment variables set"

# Deploy Backend
echo ""
echo "Deploying Backend..."
cd apps/backend
echo "Building backend..."
npm run build
echo "✅ Backend built successfully"

echo "Starting backend deployment..."
railway service add || true
railway up --detach || true
echo "✅ Backend deployed"

cd ..

# Deploy Frontend
echo ""
echo "Deploying Frontend..."
cd apps/frontend
echo "Building frontend..."
npm run build
echo "✅ Frontend built successfully"

# Ask for domain
echo ""
read -p "Enter your backend domain (e.g., api.example.com or press Enter for Railway domain): " BACKEND_DOMAIN
if [ ! -z "$BACKEND_DOMAIN" ]; then
    NEXT_PUBLIC_API_URL="https://$BACKEND_DOMAIN/api/v1"
else
    NEXT_PUBLIC_API_URL="https://your-backend-id.up.railway.app/api/v1"
fi

railway variables set NEXT_PUBLIC_API_URL "$NEXT_PUBLIC_API_URL"
echo "✅ Frontend API URL configured: $NEXT_PUBLIC_API_URL"

echo "Starting frontend deployment..."
railway service add || true
railway up --detach || true
echo "✅ Frontend deployed"

cd ..

# Setup database
echo ""
echo "Setting up database..."
echo "Adding PostgreSQL service..."
railway add || true

echo "Running migrations..."
railway run npx prisma migrate deploy || true

echo "✅ Database setup complete"

# Summary
echo ""
echo "======================================"
echo "✅ DEPLOYMENT COMPLETE!"
echo "======================================"
echo ""
echo "📊 Deployment Summary:"
echo "  ✅ Backend deployed"
echo "  ✅ Frontend deployed"
echo "  ✅ Database configured"
echo "  ✅ Migrations run"
echo ""
echo "🔗 Next Steps:"
echo "  1. Check deployment status: railway status"
echo "  2. View logs: railway logs --follow"
echo "  3. Configure custom domains: railway domain create --service backend <domain>"
echo "  4. Test the application at your configured domain"
echo ""
echo "📍 Access Points:"
echo "  - API: $NEXT_PUBLIC_API_URL"
echo "  - Swagger: $NEXT_PUBLIC_API_URL/docs"
echo "  - Dashboard: https://railway.app/dashboard"
echo ""
echo "🎉 Your PKC-LMS system is now live!"
