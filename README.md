# Lakshya's Portfolio

Personal developer portfolio for Lakshya Gupta featuring an obsidian-and-gold editorial interface, interactive project showcases, and a hybrid AI Twin chatbot powered by a server-side Gemini proxy with an automatic offline fallback.

Live site: [https://portfolio-lakshya-ten.vercel.app/](https://portfolio-lakshya-ten.vercel.app/)

## Key Features

- **Editorial Portfolio Views**: Multi-route SPA covering `Home`, `About`, `Projects`, `AI Twin` (`/ai-twin`), and `Contact`, with a custom `404` page, React `ErrorBoundary`, and scroll-to-top navigation.
- **Lakshya AI Twin (Hybrid Live + Offline)**: Calls the Vercel serverless proxy at `POST /api/chat` (keeping `GEMINI_API_KEY` strictly server-side with `x-goog-api-key` auth, rate limiting, and input/history caps). Falls back cleanly to a local regex keyword database (`Offline DB`) when the API key is not configured or the upstream provider is unavailable.
- **Honest Contact Form**: Supports an optional `VITE_CONTACT_ENDPOINT` (e.g. Formspree) for direct form delivery, and falls back to a pre-filled `mailto:` draft when no endpoint is configured.
- **Accessibility & Motion Craft**: Respects `prefers-reduced-motion` via Framer Motion's `<MotionConfig reducedMotion="user">`, includes focus-visible outlines, keyboard `Escape` handling for modals and mobile navigation, accessible ARIA roles, and WCAG AA contrast adjustments.
- **Hardened Vercel Routing**: Root `vercel.json` preserves `/api/*` serverless routes, rewrites SPA paths to `index.html`, sets security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`), and applies immutable caching to `/assets/*`.

## Tech Stack

- **Frontend**: React 19, Vite 7, Tailwind CSS 4, Framer Motion 12, React Router DOM 7, Lucide React
- **Serverless API**: Vercel Function (`api/chat.js`) calling Google Gemini (`gemini-2.5-flash` by default, configurable via `GEMINI_MODEL`)
- **Typography**: `Sora`, `Outfit`, and `JetBrains Mono`

## Repository Structure

```text
.
├── api/
│   └── chat.js                 # Server-side Gemini proxy (POST /api/chat)
├── public/
│   ├── favicon.svg
│   ├── lakshya.png
│   ├── images/
│   │   ├── roguedex.png
│   │   └── sentinelflow.png
│   └── resumes/
│       └── Lakshya_Resume.pdf
├── src/
│   ├── components/
│   │   ├── AITwin.jsx          # Hybrid AI Twin chat UI (live proxy + offline DB)
│   │   └── Sidebar.jsx         # Top navigation bar & mobile drawer
│   ├── pages/
│   │   ├── Home.jsx            # Landing hero, cycling highlights, AI Twin modal
│   │   ├── About.jsx           # Summary, internship, skills, education
│   │   ├── Projects.jsx        # Featured projects showcase
│   │   └── Contact.jsx         # Contact details & form (endpoint or mailto fallback)
│   ├── App.jsx                 # Router, MotionConfig, ErrorBoundary, NotFound
│   ├── index.css               # Tailwind v4 theme tokens & base styles
│   └── main.jsx                # React entry point
├── .env.example                # Environment variable template
├── index.html
├── package.json
├── vercel.json                 # Vercel rewrites, security & cache headers
└── vite.config.js
```

## Environment Variables

Copy `.env.example` to `.env.local` for local serverless testing (or configure in the Vercel dashboard):

| Variable | Scope | Description |
| :--- | :--- | :--- |
| `GEMINI_API_KEY` | Server-side only | Google Gemini API key used by `api/chat.js`. **Never prefix with `VITE_`.** |
| `GEMINI_MODEL` | Server-side only | Optional model override (defaults to `gemini-2.5-flash`). |
| `VITE_CONTACT_ENDPOINT` | Client (optional) | External form POST URL (e.g. Formspree). Without it, the form opens a `mailto:` draft. |

## Local Development

### Prerequisites

- Node.js 18+
- npm (or pnpm / yarn)

### Commands

```bash
# 1. Clone and install
git clone https://github.com/Lakshyagupta23/portfolio-lakshya.git
cd portfolio-lakshya
npm install

# 2. Run Vite dev server (http://localhost:5173)
# Note: /api/chat requires Vercel CLI (`vercel dev`) to run locally; otherwise AI Twin uses Offline DB.
npm run dev

# 3. Build and preview production bundle
npm run build
npm run preview
```

## Deployment

Deploy to **Vercel** via Git integration or the Vercel CLI:

```bash
vercel --prod
```

Add `GEMINI_API_KEY` (and optionally `GEMINI_MODEL` and `VITE_CONTACT_ENDPOINT`) in Vercel Project Settings -> Environment Variables, then trigger a redeploy so the `Live AI` badge activates.

---
*Created by [Lakshya Gupta](https://github.com/Lakshyagupta23).*
