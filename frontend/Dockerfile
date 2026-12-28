# Build stage: compile the React + Vite website to static files.
FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci --no-audit --no-fund

COPY . .

# Address of the backend API the contact form posts to. Override as a build arg if it changes.
ARG VITE_API_URL=https://api.aiaxiss.com
ENV VITE_API_URL=$VITE_API_URL

RUN npm run build

# Serve stage: plain static hosting of the built site.
FROM nginx:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
