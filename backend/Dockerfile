# syntax=docker/dockerfile:1
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY tsconfig.json ./
COPY src ./src
ENV PORT=3001
EXPOSE 3001
CMD ["npx", "ts-node", "src/server.ts"]
