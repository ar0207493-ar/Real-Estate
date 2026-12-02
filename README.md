# Darna | دارنا

Real estate presentation website with 43 pages, original Darna editorial content, a property collection, advisor profiles and a responsive Contact page.

## Performance delivery

All 43 pages now ship rendered HTML without the old Next runtime. Home uses one self-hosted JavaScript bundle including GSAP, ScrollTrigger and SplitText. Other pages use two JavaScript modules (a shared React/GSAP/header module and the page's interaction module), and one consolidated stylesheet instead of 28–37 scripts and 13–22 stylesheets. Search, advisor profiles, blog pagination, article routes, press dialogs, neighborhood filters and Contact keep their authored React interactions. About team carousels and Services story tabs use native browser controls. Content is rendered before JavaScript runs.

All 43 page shells are served from Vercel's CDN with ordinary HTML navigation. Unused Next scripts and RSC payloads have been removed. The build creates responsive AVIF hero and WebP content images, prioritises the actual hero and inlines Home's compact styles for stable initial geometry. React's server and client output use the same responsive image attributes. Films share one content-hashed static WebM URL with immutable caching and byte-range delivery; they load/play only in view, pause offscreen, and wait for manual play with reduced motion. Posters load ahead of entry. Fonts, scripts, imagery and data remain on the same domain.

`npm run build` generates `public/rendered/`, hashed assets in `public/perf/` and an ignored image-variant manifest for compatibility image URLs. `scripts/home.js` and `scripts/home.css` own Home interactions. `scripts/pages-build.mjs` renders authored components into React islands and compiles their small entry modules. `scripts/fast-client.js` hydrates them and initializes passive controls. `authoring/passive-pages.json` preserves the approved About/Services main markup. `scripts/banner-motion.js` applies the supplied 0.5s character animation (0.03s stagger, back.out(1.7)); text is restored on completion/resize. `scripts/image-motion.js` uses a one-time 1.2s power3.inOut polygon reveal on decoded photos. Unloaded/error/no-JS photos remain unclipped. All libraries are bundled locally. The saved export under `site/` remains build input and compatibility data; obsolete framework scripts and payloads have been removed.

`scripts/performance-check.mjs` checks five Home layouts, menu/Escape, images, story transitions and article navigation. `scripts/pages-check.mjs` covers interior-page filters, dialogs, pagination, native carousels, video caching, mobile/desktop overflow and menus. `scripts/production-smoke.mjs` checks all 43 routes and Contact validation/storage/refresh. Set `TEST_URL` for live verification. Lighthouse scores from earlier delivery revisions are historical; see the revision notes in `reports/performance-summary.json`.

## Run locally

Node.js 24 is required. Build dependencies are installed once. Display and browser-local interactions need no external APIs.

```sh
npm ci
npm run build
npm start
```

Open http://127.0.0.1:4180/. `npm run check` verifies the complete runtime; `npm run build` prepares static assets for Vercel.

The published DOM and its matching CSS/JavaScript use the `drn-` class namespace. `scripts/namespace.mjs` converts the saved authoring identifiers consistently, including dynamic selectors, and rehashes modules/styles after rewriting their imports. Asset paths, branding, data attributes and custom properties retain their names. `reports/class-migration.json` lists the 460 rendered classes. Home article photographs are assigned their downloaded local files before responsive image variants are generated; no empty image source is allowed by `scripts/local-assets-check.mjs`.

`scripts/section-motion.js` adds short, one-time GSAP word entrances to section headings and introductory/step copy on entry. Step rows also reveal a blue rule and accent index. Splitting happens only when text is visible and is reverted after the tween or during resize; content is never hidden waiting for a trigger. Reduced motion skips the effect. `scripts/section-motion-check.mjs` checks actual moving words, the accent line, fixed row height, single playback and reduced motion at mobile/desktop widths.

Home's About introduction is authored in `authoring/home-about/section.html`, styled by `scripts/home-about.css` and inserted during the Home build. It uses the downloaded property film in a stable responsive frame. `scripts/media.js` handles viewport playback and the accessible Play/Pause control, including persistent manual pause and reduced-motion manual start. `scripts/home-about-check.mjs` checks real decoded playback and controls at mobile/tablet/desktop sizes.

`scripts/house-particles.js` adds an on-demand photo-pixel scatter to the foreground banner villa. Fine-pointer movement displaces nearby sampled pixels; they ease back to their origins with a frame-normalized 0.1 factor. The static house stays visible. Sampling and particles are bounded; animation stops when settled and resets on resize/offscreen/hidden tab. Touch and reduced motion skip it. `scripts/house-particles-check.mjs` checks rendered scatter, settling, resize and the static fallbacks. The heading keeps the supplied SplitText character values unchanged.

Builds clear only the verified project `public/` output, regenerate its assets and discard unreferenced intermediate bundles. Two unused old logo masks, nine unused legacy fonts, 61 obsolete JavaScript files and 43 RSC payloads were deleted from source; embedded legacy scripts and unused RSC routing were removed. Source HTML/CSS and all images needed by galleries, articles and advisors remain. Cleanup details are in `reports/source-cleanup.json` and `reports/build-cleanup.json`.

For a ready-built offline copy, run `node scripts/offline-package.mjs` after building. The allowlisted package is created under ignored `deliverables/`, with all runtime assets and source files, without credentials, browser profiles, Git metadata or node_modules. With Node.js 24 already installed, `Start-Darna.cmd` or `node dev.mjs` starts the included build without npm installation or internet access. The build dependencies are required only to rebuild edited source. Internal page navigation still uses local URLs. The downloaded ZIP must be extracted and served locally rather than opening HTML files directly.

## Vercel

Use the Other framework preset, `npm run build`, and the `public` output directory. The included Vercel configuration serves static assets through the CDN and routes page, image-alias and saved-data requests through a small Node function. Direct URLs, page refreshes and video byte ranges are supported. Legacy framework request headers now receive the ordinary HTML page.

`site/` is the clean, prepared runtime export. Its manifest deduplicates image and video aliases: only independent architectural photography, Darna artwork and generated advisor avatars are served. Original reference-site images/videos, private caches, logs, credentials and personal browser data are excluded.

`authoring/` retains authored JSX, CSS and content JSON. The supplied website began as production HTML/JavaScript rather than an original framework repository. Page JSX and JSON now rebuild directly with `npm run build`; the saved `site/` styles and passive About/Services markup provide the remaining presentation. Header class aliases are applied during compilation. Changes to exported presentation CSS are included on the next build.

All property prices, addresses, advisor identities and contact details are sample presentation content. Contact enquiries are validated and saved on the visitor's device only; the page explicitly states that no email is sent. No online CRM, mail provider, tracking or account service is connected.

Photo credits are available at `/photography-credits.html` and in `authoring/photography-sources.json`. Original sites and stock photographers are not represented as Darna listings or team members.

The supplied motion replaces the former fade/zoom entrances; interactive photo sliders and hover overlays remain. Home section rendering is no longer gated with content-visibility. `node scripts/motion-check.mjs` verifies character restoration, resizing mid-animation, image clipping, repeat scroll, delayed image delivery, reduced motion and the principal React pages. The earlier Lighthouse numbers in reports/performance-summary.json belong to the previous delivery and have not been re-audited for the new GSAP motion.
