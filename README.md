# Darna | دارنا

Real estate presentation website with 43 pages, original Darna editorial content, a property collection, advisor profiles and a responsive Contact page.

## Performance delivery

The public Home page is now statically rendered and progressively enhanced with one self-hosted JavaScript bundle including GSAP, ScrollTrigger and SplitText. It preserves the existing banner roofline/headline geometry, menu, compact scrolling header, the supplied one-time image clip reveals and character heading entrance, directional story-photo transitions, article links and newsletter preview notice. The old full Next/React hydration runtime is no longer downloaded on Home. Content is visible without JavaScript. The other pages retain their existing React interactions.

All 43 page shells are served from Vercel's CDN; RSC requests remain separate from HTML. Image compatibility aliases resolve to appropriately sized modern images with CDN caching; unchanged JPEG URLs on the other pages receive compressed JPEG fallbacks. The build creates AVIF hero variants and WebP content images, removes unused preloads, prioritises the actual hero, inlines Home's compact styles for stable initial geometry and reliable lazy image loading. Video loading begins near the viewport. Fonts, imagery and all data remain on the same domain; no external service is needed for display.

`npm run build` generates `public/rendered/`, content-hashed assets in `public/perf/` and an ignored image-variant manifest used by the image compatibility endpoint. `scripts/home.js` and `scripts/home.css` own Home interactions. `scripts/banner-motion.js` applies the supplied 0.5s character animation (0.03s stagger, back.out(1.7)) after measuring the original headline; text is restored on completion/resize. `scripts/image-motion.js` uses a 1.2s power3.inOut polygon reveal on loaded photos, once per entry, with ScrollTrigger. Photos load ahead of the viewport and stay visible if scripts, image delivery or motion are unavailable. `scripts/pages-motion.js` adds the same photo reveal after React hydration on the other pages. All animation libraries are bundled locally. `scripts/optimize.mjs` builds those assets, retaining the existing headline layout calculation from `authoring/brand-top/top.jsx`. The source export under `site/` stays available for the other pages and rebuilding.

`scripts/performance-check.mjs` checks five responsive layouts, menu/Escape, loaded images, both story transitions, article navigation and the other main pages. Set `TEST_URL` to the production URL for live verification. Lighthouse audit summaries are recorded under `reports/`; full temporary audit JSON/screenshots are local diagnostic artifacts.

## Run locally

Node.js 24 is required. Build dependencies are installed once. Display and browser-local interactions need no external APIs.

```sh
npm ci
npm run build
npm start
```

Open http://127.0.0.1:4180/. `npm run check` verifies the complete runtime; `npm run build` prepares static assets for Vercel.

## Vercel

Use the Other framework preset, `npm run build`, and the `public` output directory. The included Vercel configuration serves static assets through the CDN and routes page, image-alias and saved-data requests through a small Node function. Direct URLs, page refreshes, Next RSC payloads and video byte ranges are supported.

`site/` is the clean, prepared runtime export. Its manifest deduplicates image and video aliases: only independent architectural photography, Darna artwork and generated advisor avatars are served. Original reference-site images/videos, private caches, logs, credentials and personal browser data are excluded.

`authoring/` retains the authored JSX, CSS and content JSON used to produce this export. The supplied website began as production HTML/JavaScript rather than an original framework repository. These source files document the custom UI; the deployable runtime is already compiled and does not require the original local authoring environment. When changing authoring files, regenerate the prepared runtime in the authoring workspace and replace the clean `site/` export before deploying. Direct edits to exported CSS/runtime files are also deployed on the next push.

All property prices, addresses, advisor identities and contact details are sample presentation content. Contact enquiries are validated and saved on the visitor's device only; the page explicitly states that no email is sent. No online CRM, mail provider, tracking or account service is connected.

Photo credits are available at `/photography-credits.html` and in `authoring/photography-sources.json`. Original sites and stock photographers are not represented as Darna listings or team members.

The supplied motion replaces the former fade/zoom entrances; interactive photo sliders and hover overlays remain. Home section rendering is no longer gated with content-visibility. `node scripts/motion-check.mjs` verifies character restoration, resizing mid-animation, image clipping, repeat scroll, delayed image delivery, reduced motion and the principal React pages. The earlier Lighthouse numbers in reports/performance-summary.json belong to the previous delivery and have not been re-audited for the new GSAP motion.
