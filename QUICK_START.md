# PKC-LMS Quick Start Guide

**Get the system running in 10 minutes.**

---

## Prerequisites

- Docker & Docker Compose installed
- Node.js 20 LTS
- pnpm 8+ (`npm install -g pnpm`)
- Git

## Step 1: Navigate to Project

```bash
cd C:\Users\kenneth.chisulo\tracker\pkc-lms
```

## Step 2: Start Docker Services

```bash
docker-compose up -d
```

This starts:
- PostgreSQL (port 5432)
- Redis (port 6379)
- pgAdmin (port 5050) — user: admin@pkclegalpractitioners.com / password: admin
- Redis Commander (port 8081)
- MailHog (port 8025)

**Wait for services to be healthy (30-60 seconds)**

## Step 3: Install Dependencies

```bash
pnpm install
cd apps/backend
pnpm install
cd ../frontend
pnpm install
cd ../..
```

## Step 4: Run Database Migrations

```bash
cd apps/backend
pnpm prisma migrate dev --name init
```

This:
- Creates all database tables
- Sets up indexes and constraints
- Runs seeders (creates default roles, permissions, admin user)

## Step 5: Start Development Servers

**Terminal 1 - Backend API:**
```bash
cd apps/backend
pnpm dev
```

Expected output:
```
[Nest] 12345   - 12/21/2026, 10:00:00 AM     LOG [NestFactory] Starting Nest application...
Application is running on 0.0.0.0:3001
API documentation available at http://localhost:3001/api/v1/docs
```

**Terminal 2 - Frontend App:**
```bash
cd apps/frontend
pnpm dev
```

Expected output:
```
  ▲ Next.js 14.0.4
  - Local:        http://localhost:3000
  - Environments: .env.local
```

## Step 6: Access the Application

| Service | URL | Purpose |
|---------|-----|---------|
| **Frontend** | http://localhost:3000 | Main application |
| **API Docs** | http://localhost:3001/api/v1/docs | Swagger documentation |
| **Health Check** | http://localhost:3001/api/v1/health | API status |
| **pgAdmin** | http://localhost:5050 | Database management |
| **Redis Commander** | http://localhost:8081 | Cache management |
| **MailHog** | http://localhost:8025 | Email testing |

## Default Credentials (Development Only)

- **Email:** admin@pkclegalpractitioners.com
- **Password:** Admin@1234

⚠️ **Change these immediately for any shared environment!**

---

## Useful Commands

### Backend Commands
```bash
cd apps/backend

# Run in development mode
pnpm dev

# Run tests
pnpm test

# Generate Prisma client
pnpm prisma:generate

# View database in Studio
pnpm prisma:studio

# Reset database (clears all data)
pnpm db:reset

# Format code
pnpm format

# Lint code
pnpm lint
```

### Frontend Commands
```bash
cd apps/frontend

# Run in development mode
pnpm dev

# Build for production
pnpm build

# Run production build
pnpm prod

# Run tests
pnpm test

# Format code
pnpm format

# Check types
pnpm type-check
```

### Docker Commands
```bash
# Start all services
docker-compose up -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f

# Reset everything (clears databases)
docker-compose down -v && docker-compose up -d

# Stop and remove containers/volumes
docker-compose down -v
```

---

## Troubleshooting

### "Port 3001 already in use"
```bash
# Find process using port
netstat -ano | findstr :3001

# Kill process (replace PID)
taskkill /PID <PID> /F
```

### "Cannot connect to database"
```bash
# Check Docker services are running
docker-compose ps

# View logs
docker-compose logs postgres

# Restart services
docker-compose restart
```

### "Module not found errors"
```bash
# Reinstall dependencies
rm -rf node_modules apps/*/node_modules
pnpm install

# Generate Prisma client
cd apps/backend
pnpm prisma:generate
```

### "Database migration failed"
```bash
# Reset database and run migrations
cd apps/backend
pnpm db:reset
```

---

## Development Workflow

1. **Create a feature branch**
   ```bash
   git checkout -b feature/my-feature
   ```

2. **Make changes** in `apps/backend/src` or `apps/frontend/src`

3. **Test changes**
   ```bash
   cd apps/backend
   pnpm test
   ```

4. **Format and lint**
   ```bash
   pnpm format
   pnpm lint
   ```

5. **Commit changes**
   ```bash
   git add .
   git commit -m "feat: add my feature"
   ```

6. **Push and create PR**
   ```bash
   git push origin feature/my-feature
   ```

---

## API Usage Example

```bash
# Login
curl -X POST http://localhost:3001/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@pkclegalpractitioners.com","password":"Admin@1234"}'

# Response will include access token
# {
#   "statusCode": 200,
#   "message": "Success",
#   "data": {
#     "user": {...},
#     "access_token": "eyJhbGc..."
#   }
# }

# Use token for protected endpoints
curl -H "Authorization: Bearer eyJhbGc..." \
  http://localhost:3001/api/v1/auth/me
```

---

## Next Steps

After getting the system running:

1. **Explore the API** at http://localhost:3001/api/v1/docs
2. **Read PHASE_1_DEVELOPMENT.md** for implementation priorities
3. **Follow PROJECT_ROADMAP.md** for the overall vision
4. **Start implementing** authentication features

---

## Getting Help

- **Quick Setup Issues?** → Check "Troubleshooting" above
- **Architecture Questions?** → Read `PROJECT_ROADMAP.md`
- **Phase 1 Details?** → Read `PHASE_1_DEVELOPMENT.md`
- **API Usage?** → Check Swagger docs at http://localhost:3001/api/v1/docs

---

**Happy coding! 🚀**
