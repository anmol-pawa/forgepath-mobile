# ForgePath

ForgePath is a mobile-first, installable learning companion for a DBA moving into software engineering. It covers programming practice, math, operating systems, networking, DBMS internals, SQL and PostgreSQL, AWS, Docker, Kubernetes, system design, DSA, and interview preparation.

## What is included

- A 24-week curriculum tailored to a DBA-to-engineer transition
- Locally authored lessons, code snippets, active-recall quizzes, and interactive concept flows
- In-app YouTube/direct-video player with support for a pasted public video URL
- Persisted per-device progress, light/dark mode, and text zoom
- PWA manifest and service worker for app-like installation and offline caching

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The static site is emitted to `dist/`.

## Supabase progress sync

ForgePath is ready to synchronize progress through Supabase while retaining a local offline copy.

1. Create a Supabase project and enable **Anonymous Sign-Ins** in the Auth settings.
2. Run [`supabase/migrations/001_user_progress.sql`](supabase/migrations/001_user_progress.sql) in the Supabase SQL editor.
3. Copy `.env.example` to `.env.local` and add the project URL plus its **publishable** key. Never put a service-role key in this app.
4. For the GitHub Pages deployment, add `SUPABASE_URL` as a repository **variable** and `SUPABASE_PUBLISHABLE_KEY` as a repository **secret** under **Settings → Secrets and variables → Actions**, then rerun the Pages workflow or push a change.
5. Rebuild and deploy. The Settings screen changes from “Local” to “Synced” after the first successful connection.

Anonymous progress is tied to the browser session on that device. A signed-in account flow is the appropriate next addition for cross-device recovery or recovery after browser data is cleared.

## Install on an iPhone 12 Pro

Host the built site on HTTPS, open it in Safari on the iPhone, then tap **Share → Add to Home Screen**. ForgePath opens full-screen without an App Store listing.

For GitHub Pages project hosting, build with the repository base path:

```powershell
$env:VITE_BASE_PATH = '/forgepath-mobile/'
npm run build
```

The same build also works with any HTTPS static host at `/` without the extra environment variable.

## Content principles

The app contains original concise teaching notes rather than reproducing third-party courses. Source attribution is shown in the app settings. Videos use provider embeds and remain optional.
