FROM node:26-trixie-slim
WORKDIR /backend
COPY backend/package.json backend/package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund && npm cache clean --force
COPY backend/src ./src
ENV NODE_ENV=production
USER node
EXPOSE 3001
HEALTHCHECK --interval=10s --timeout=4s --start-period=5s CMD ["node", "-e", "fetch('http://127.0.0.1:3001/api/health').then(r=>process.exit(r.ok?0:1),()=>process.exit(1))"]
CMD ["node", "src/main.ts"]
