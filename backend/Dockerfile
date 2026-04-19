FROM node:22-alpine AS builder

WORKDIR /app

COPY backend/package*.json backend/package-lock.json* ./
RUN npm ci

COPY backend/tsconfig*.json ./
COPY backend/src ./src
COPY backend/prisma ./prisma
COPY backend/prisma.config.ts ./
COPY backend/nest-cli.json ./

RUN npx prisma generate
RUN npm run build

FROM node:22-alpine

WORKDIR /app

RUN npm install -g tsx

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=builder /app/node_modules/@prisma ./node_modules/@prisma
COPY --from=builder /app/node_modules/@prisma/client ./node_modules/@prisma/client

ENV NODE_ENV=production
ENV DATABASE_URL="file:./prisma/dev.db"
ENV PORT=4444

EXPOSE 4444

CMD ["sh", "-c", "mkdir -p /app/prisma && tsx dist/src/main.js"]