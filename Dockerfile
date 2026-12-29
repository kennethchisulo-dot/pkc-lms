FROM node:20-alpine

WORKDIR /app

# Copy ONLY what we need - the pre-built app
COPY apps/backend/dist ./dist
COPY apps/backend/package.json ./
COPY apps/backend/node_modules ./node_modules

# Copy Prisma files for migrations
COPY prisma ./prisma

EXPOSE 3001

HEALTHCHECK --interval=30s --timeout=3s --start-period=40s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3001/health', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})" || exit 1

CMD ["node", "dist/main"]
