# ─────────────────────────────────────────────
# Stage 1: build and run the publish gate
# ─────────────────────────────────────────────
FROM node:22-alpine AS build

# sharp needs these on Alpine
RUN apk add --no-cache libc6-compat vips-dev

WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .
# Type check, build, and the content/compliance gate. A failing gate fails the image build.
RUN npm run verify

# ─────────────────────────────────────────────
# Stage 2: serve with nginx
# ─────────────────────────────────────────────
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
HEALTHCHECK CMD wget -qO- http://127.0.0.1/ >/dev/null || exit 1
CMD ["nginx", "-g", "daemon off;"]
