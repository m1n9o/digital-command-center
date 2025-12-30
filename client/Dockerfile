FROM node:20-alpine AS build

WORKDIR /app

# Copy root-level package files
COPY package.json pnpm-lock.yaml ./

# Copy client directory
COPY client ./client

# Copy shared directory if needed
COPY shared ./shared

# Copy config files
COPY tsconfig.json tsconfig.node.json vite.config.ts ./

# Copy patches directory
COPY patches ./patches

# Install dependencies
RUN npm install -g pnpm && pnpm install

# Build only the frontend (vite build)
RUN pnpm vite build

FROM nginx:alpine
COPY --from=build /app/dist/public /usr/share/nginx/html
COPY client/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
