FROM node:20-alpine

WORKDIR /app

# Copy backend files and dependencies
COPY apps/backend ./apps/backend
COPY prisma ./prisma
COPY package.json pnpm-lock.yaml ./

# Install pnpm
RUN npm install -g pnpm

# Install dependencies for backend only
WORKDIR /app/apps/backend

RUN cd /app && pnpm install --frozen-lockfile --filter backend...

WORKDIR /app/apps/backend

EXPOSE 3001

HEALTHCHECK --interval=30s --timeout=3s --start-period=40s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3001/health', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})" || exit 1

CMD ["node", "dist/main"]
