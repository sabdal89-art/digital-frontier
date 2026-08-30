# Digital Frontier — Production Deployment Guide

This document contains SPA routing requirements, server rewrite rules, and environment configurations for deploying the Digital Frontier corporate website.

---

## 1. Environment Variables

Configure the following variables in your hosting environment:

| Variable | Description | Example |
| :--- | :--- | :--- |
| `VITE_CONTACT_API_URL` | Backend endpoint for the contact form | `https://api.yourdomain.com/contact` |
| `VITE_SITE_URL` | Canonical production website URL | `https://digitalfrontier.tech` |

---

## 2. SPA Routing & Server Rewrites

Because this application utilizes `BrowserRouter` with HTML5 History API, all direct route requests (e.g. `/services`, `/solutions`, `/about`, `/contact`, `/privacy`, `/terms`) must fall back to `/index.html`.

### A. Nginx Configuration

In your Nginx server block:

```nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /var/www/digital-frontier/dist;
    index index.html;

    # Gzip Compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml image/svg+xml;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, no-transform";
    }
}
```

### B. Apache (.htaccess)

Place this `.htaccess` file inside the `dist/` or `public/` directory:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

### C. Netlify

A `_redirects` file is included in `public/_redirects` and will automatically be copied into `dist/_redirects` during build:

```text
/* /index.html 200
```

### D. Vercel

The `vercel.json` configuration file is included in the project root:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### E. Docker Deployment (with Nginx Alpine)

```dockerfile
# Build stage
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

---

## 3. Build Command

```bash
npm run build
```

The output artifacts are generated into the `dist/` directory ready for deployment.
