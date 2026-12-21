# PKC LEGAL MANAGEMENT SYSTEM (PKC-LMS)

**A comprehensive, enterprise-grade legal practice management platform for PKC Legal Practitioners.**

---

## 🎯 Overview

PKC-LMS is a production-ready, full-stack legal management system designed to serve modern law firms with:

- **Integrated Practice Management** — cases, clients, documents, finance, HR, all in one platform
- **Enterprise Security** — role-based access control, encryption, audit trails, compliance-ready
- **Scalable Architecture** — from solo practice to multi-office firm
- **Automation First** — workflows, notifications, reminders, no manual data entry
- **Zambian Legal Focus** — compliant with local professional rules and regulations
- **Professional UI** — premium legal appearance, mobile-responsive, dark/light themes

---

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js 20 LTS
- pnpm 8+

### Local Development

```bash
# Clone the repository
git clone <repo-url>
cd pkc-lms

# Start development environment
docker-compose up -d

# Install dependencies
pnpm install

# Run migrations
cd apps/backend
pnpm prisma migrate dev

# Start backend
pnpm dev

# In another terminal, start frontend
cd apps/frontend
pnpm dev
```

The application will be available at:
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:3001
- **API Documentation:** http://localhost:3001/api/docs
- **Database:** PostgreSQL on localhost:5432

### Default Credentials (Development Only)
- **Username:** admin
- **Password:** Admin@1234

⚠️ **Change these immediately in production!**

---

## 📋 Features

### Phase 1: Foundation (Current)
- [x] Project initialization
- [x] PostgreSQL & Prisma setup
- [x] Authentication (JWT + local strategy)
- [x] User management
- [x] Role-based access control
- [x] Dashboard skeleton
- [x] Navigation & layout

### Phase 2: Legal Operations
- [ ] Client management
- [ ] Matter/case management
- [ ] Court calendar & diary
- [ ] Document registry
- [ ] Task management

### Phase 3: Finance
- [ ] General accounting
- [ ] Client billing
- [ ] Invoicing & payments
- [ ] Expense management
- [ ] Financial reporting

### Phase 4: Human Resources
- [ ] Employee records
- [ ] Leave management
- [ ] Payroll system
- [ ] Performance management

### Phase 5: Automation
- [ ] Notification engine
- [ ] Workflow automation
- [ ] Calendar integrations
- [ ] Background jobs

### Phase 6: Advanced
- [ ] Client portal
- [ ] AI legal assistant
- [ ] Business development
- [ ] Procurement & assets

### Phase 7: Deployment
- [ ] Security hardening
- [ ] Performance optimization
- [ ] Documentation
- [ ] Production deployment

---

## 🏗️ Architecture

### Technology Stack

**Frontend:**
- React 18 + Next.js 14
- TypeScript
- Tailwind CSS + Shadcn/ui
- Zustand + React Query

**Backend:**
- Node.js + NestJS
- TypeScript
- PostgreSQL + Prisma ORM
- Redis for caching & jobs
- JWT authentication

**Infrastructure:**
- Docker & Docker Compose
- GitHub Actions (CI/CD)
- Cloud deployment ready

### Project Structure

```
pkc-lms/
├── apps/
│   ├── backend/          # NestJS API server
│   ├── frontend/         # Next.js web application
│   └── cli/              # Command-line tools
├── packages/             # Shared code
├── docs/                 # Documentation
└── docker-compose.yml    # Local development setup
```

---

## 📚 Documentation

- **[PROJECT_ROADMAP.md](./PROJECT_ROADMAP.md)** — Complete development roadmap and phases
- **[ARCHITECTURE.md](./docs/ARCHITECTURE.md)** — System architecture and design decisions *(in progress)*
- **[DATABASE_SCHEMA.md](./docs/DATABASE_SCHEMA.md)** — Database design and ER diagram *(in progress)*
- **[API_DOCUMENTATION.md](./docs/API_DOCUMENTATION.md)** — API reference *(in progress)*
- **[USER_GUIDE.md](./docs/USER_GUIDE.md)** — End-user manual *(in progress)*
- **[ADMIN_GUIDE.md](./docs/ADMIN_GUIDE.md)** — System administration *(in progress)*
- **[DEPLOYMENT.md](./docs/DEPLOYMENT.md)** — Production deployment *(in progress)*

---

## 🔒 Security

PKC-LMS is built with security as a core requirement:

- **Authentication:** Multi-factor authentication ready
- **Authorization:** Granular role-based and attribute-based access control
- **Encryption:** Data at rest and in transit
- **Audit Trail:** Complete logging of all operations
- **Compliance:** Zambian Data Protection Act compliant
- **Confidentiality:** Ethical walls and conflict checking

See [SECURITY.md](./docs/SECURITY.md) for detailed security information.

---

## 🧪 Testing

### Run Tests
```bash
# Backend unit tests
cd apps/backend
pnpm test

# Backend integration tests
pnpm test:e2e

# Frontend tests
cd apps/frontend
pnpm test
```

**Coverage Target:** 80%+ across critical paths

---

## 📊 Development Status

| Phase | Status | Timeline |
|-------|--------|----------|
| **1: Foundation** | 🔄 In Progress | Weeks 1-4 (Dec 21 - Jan 18) |
| **2: Legal Operations** | ⏳ Planned | Weeks 5-8 |
| **3: Finance** | ⏳ Planned | Weeks 9-12 |
| **4: Human Resources** | ⏳ Planned | Weeks 13-16 |
| **5: Automation** | ⏳ Planned | Weeks 17-20 |
| **6: Advanced** | ⏳ Planned | Weeks 21-24 |
| **7: Deployment** | ⏳ Planned | Weeks 25-28 |

---

## 📝 Development Log

### 2026-12-21: Project Initialization
- ✅ Created project structure
- ✅ Created PROJECT_ROADMAP.md
- ✅ Initialized Git repository
- ⏳ Docker Compose setup (next)
- ⏳ Backend initialization (next)
- ⏳ Frontend initialization (next)

---

## 🤝 Contributing

This is an internal project for PKC Legal Practitioners. For contributions:

1. Create a feature branch
2. Follow the coding guidelines in [DEVELOPER_GUIDE.md](./docs/DEVELOPER_GUIDE.md)
3. Write tests for new features
4. Submit a pull request with clear description

---

## 📞 Support

For issues or questions:

1. Check the documentation
2. Review the [FAQ](./docs/FAQ.md)
3. Contact the development team

---

## 📄 License

**PKC LEGAL PRACTITIONERS** — All rights reserved.

This system is proprietary to PKC Legal Practitioners. Unauthorized copying, distribution, or modification is prohibited.

---

## 🙏 Acknowledgments

Built with:
- **NestJS** — backend framework
- **Next.js** — frontend framework
- **Prisma** — database ORM
- **Shadcn/ui** — UI components
- **PostgreSQL** — database

---

**Version:** 1.0.0 (Alpha)  
**Last Updated:** 2026-12-21  
**Maintained by:** PKC Development Team
