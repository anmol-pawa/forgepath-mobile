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
