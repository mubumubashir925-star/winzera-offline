# Winzera — Project Guide

Offline competition / fest management PWA. All data stays on the device (IndexedDB).

```
public/            Cloudflare Pages serves this folder
  index.html       page shell
  app.css          all styles
  app.js           all app logic
  sw.js            offline cache (bump CACHE_VERSION on every release)
  manifest.json  _headers  _redirects  icons/
.github/           Android release workflows (build from the mobile-app branch)
```

Cloudflare Pages: Build command empty, **Build output directory: `public`**.

Modes: Setup → Competition Mode (Team / Individual). Only the view changes; data is kept.

The `mobile-app` branch has its own `index.html`, so changes here do not reach the Android  APK.
