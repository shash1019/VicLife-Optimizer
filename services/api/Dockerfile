# Dev-friendly image with tsx for hot reload
FROM node:20-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY tsconfig.json ./
COPY src ./src

# For dev we run tsx watch; for prod you'd build then 'node dist/index.js'
EXPOSE 8080
CMD ["npm", "run", "dev"]