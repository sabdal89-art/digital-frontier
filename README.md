# Digital Frontier — Corporate Website

Digital Frontier is an engineering-driven technology company specializing in custom software development, high-performance web applications, mobile apps, business automation, and cloud deployments.

**Tagline**: *Building the Future, Today.*

---

## 🚀 Tech Stack

- **Frontend**: React 18 with TypeScript (strict type validation)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion (respects `prefers-reduced-motion`)
- **Routing**: React Router v6 (`BrowserRouter`)
- **Icons**: Lucide React
- **Bundler**: Vite 6

---

## 🛠️ Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

| Variable | Description | Default |
| :--- | :--- | :--- |
| `VITE_CONTACT_API_URL` | Backend endpoint for the contact form | `/api/contact` |
| `VITE_SITE_URL` | Canonical URL for SEO metadata | `https://digitalfrontier.tech` |

### 3. Start Development Server
```bash
npm run dev
```

The application will be accessible at `http://localhost:5173`.

---

## 📦 Production Build & Testing

### Type-Check & Build
```bash
npm run build
```

This compiles TypeScript (`tsc`) and outputs the production bundle to `dist/`.

### Preview Production Build Locally
```bash
npm run preview
```

---

## 🌐 SPA Routing & Deployment

Because this application uses client-side routing (`BrowserRouter`), your web server or hosting platform must rewrite all non-file route requests to `/index.html`.

- **Netlify**: Pre-configured via `public/_redirects`.
- **Vercel**: Pre-configured via `vercel.json`.
- **Nginx / Apache / Docker**: See detailed instructions in [DEPLOYMENT.md](DEPLOYMENT.md).

---

## 📁 Project Architecture

```text
src/
  assets/              # Visual assets
  components/
    home/              # Hero, Trust, Services, Process, CTA, Network visual
    layout/            # Navbar, Footer, PageWrapper, ScrollToTop, SEO
    services/          # Service detail components
    solutions/         # Solution cards and realistic mockup renderers
    ui/                # Button, Badge, Card, Logo, SectionHeader
  data/
    company.ts         # Centralized company configuration (truthful, no fake data)
    services.ts        # Service lines & capabilities
    solutions.ts       # Solution projects, capabilities, and status system
  hooks/               # Custom React hooks (useScrollPosition)
  pages/
    Home.tsx           # Landing page
    Services.tsx       # Detailed capabilities
    Solutions.tsx      # Solutions portfolio with status filters
    About.tsx          # Mission, Vision, Values, Standards
    Contact.tsx        # API-ready contact form with validation & states
    Privacy.tsx        # Privacy policy
    Terms.tsx          # Terms of use
  services/
    contactService.ts  # Functional API-ready contact submission handler
  types/               # Centralized TypeScript definitions
  utils/               # Utility functions (cn helper)
  App.tsx              # Root routes definition
  main.tsx             # Application bootstrap
  index.css            # Global Tailwind styles & accessibility rules
```

---

## ⚖️ License & Confidentiality

© 2026 Digital Frontier. All rights reserved.
