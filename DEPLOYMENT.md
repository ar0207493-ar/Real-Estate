# Production deployment

- Website: https://darna-real-estate-amber.vercel.app
- Contact: https://darna-real-estate-amber.vercel.app/contact
- GitHub: https://github.com/ar0207493-ar/Real-Estate
- Vercel project: `addiztech/darna-real-estate`
- Initial runtime commit: `cf04775f00911904554089ce75177811687a2072`
- Initial deployment: `dpl_HrrZdcWFSKLmQkXCAWvJ9PuNjT5j`

Production was deployed using the authenticated Vercel CLI. The public production domain loads without a Vercel sign-in. Direct HTTP checks passed for all 43 routes, RSC, saved property search and video byte ranges. Contact passed browser checks at five responsive sizes, including required fields, local receipt storage, menu/footer links and direct refresh. It does not send email; the form states this explicitly.

## Current film presentation — 3 December 2026

Deployment: `dpl_QbVbBdSmewaoUf5KW8RyadjHJm1m` (`darna-real-estate-adgxfmgv9-addiztech.vercel.app`). Removed the custom Pause/Play film overlay button, its styles and its unused JavaScript toggle handlers. The film keeps muted viewport autoplay/offscreen pause; reduced-motion users retain native manual video controls. No section layout or copy was changed.

Local browser checks at 390/768/1440px pass decoded playback, no custom overlay button, viewport pause/resume, stable dimensions, reduced-motion manual playback, no overflow and zero browser/external-request errors. Offline ZIP is refreshed for the same date. See `reports/home-about-check.json`.

## Home refinement — 3 December 2026 (superseded)

Deployment: `dpl_2CVEzsciT1ZewoyARBfwTgAheQ7W` (`darna-real-estate-3dtknxlcb-addiztech.vercel.app`). Removed the rejected house particle effect and its module/test; the foreground house is static and the supplied heading entrance remains. Testimonial text now fades out before its replacement fades/slides in, retaining the directional image transition, stable reserved height, last-click queue and reduced-motion immediate change. CSS opacity/transform overrides that defeated the text transition were removed.

The Home About section now places a local film beside plain property-advice copy and Buying/Selling/Renting rows. Generic taglines, the media slogan and the old oversized film layout are removed. Mobile stacks copy before the video; controls and local/offline delivery remain. Local verification passes actual intermediate quote opacity, reverse/rapid changes, no particle canvas, fixed quote height, five Home widths, interior-page checks, three media-control viewport sizes and the 43-page local resource audit. Updated offline ZIP: `deliverables/DARNA-Offline-2026-12-03.zip`. These UI changes make no new speed-score claim.

Public browser checks also passed quote fading, rapid/reverse switches, stable height and absence of the particle effect at 390/1440px. Film playback, manual pause/resume and reduced-motion manual start pass at 390/768/1440px. All 43 direct routes, rental data and Contact validation/storage/refresh pass with zero browser errors or remote requests. See `reports/live-review-transition-check.json`, `reports/home-about-check.json` and `reports/final-route-check.json`.

## Banner interaction — 2 December 2026 (superseded)

Deployment: `dpl_AykZT9eBm67e9GUANm8yboqAXQaf` (`darna-real-estate-jw8g9hcqe-addiztech.vercel.app`), aliased to the public website. Banner heading retains the exact supplied SplitText chars: opacity 0, y 30, duration 0.5, stagger 0.03, back.out(1.7). The foreground house now has an on-demand canvas effect using pixels sampled from its local photo: nearby particles scatter on fine-pointer movement and interpolate back to origin with a frame-normalized 0.1 factor. The static house remains intact, and the animation loop stops when settled. Sampling/particle count are bounded; resize, offscreen and hidden-tab states reset it. Touch and reduced motion use the static image.

Local and public-browser tests at 1024/1440px pass visible sampled-pixel scatter, return/idle shutdown, resize reset, touch/reduced-motion skips and zero browser errors. The public Home markup matches the tested local build. Existing mobile/desktop banner character restoration, mid-animation resize, photo reveal and principal-page motion tests also pass. See `reports/house-particles-check.json`, `reports/live-house-particles-check.json` and `reports/motion-check.json`. Offline ZIP is refreshed at `deliverables/DARNA-Offline-2026-12-02.zip`. No new performance score is claimed.

## Home About delivery — 2 December 2026 (superseded)

Deployment: `dpl_CWFuAjbYcR1v2KNTyJH3JGa8eryf` (`darna-real-estate-9vre9um07-addiztech.vercel.app`), aliased to the public website. Home's About section now has a readable two-column introduction, an About link and a prominent local property film with a caption and Play/Pause control. The film frame is 2:1 on desktop and 4:3 on mobile. It uses the existing downloaded film and a local poster, starts muted on viewport entry and pauses offscreen. Manual pause persists when scrolling away/back; reduced motion waits for manual playback. The Home global button handler excludes this player control.

Local and live video checks passed at 390/768/1440px: decoded frames and advancing playback time, pause/resume, persistent manual pause, About link, stable frame sizes, reduced-motion manual play, no horizontal overflow, zero external-origin requests and zero browser errors. See `reports/home-about-check.json`. Existing interior-page and section-motion regression checks passed locally. The all-page resource scan still resolves 168 local display resources across 43 pages. The active local server remains at http://127.0.0.1:4180/ for user review.

Updated ready-built offline ZIP: `deliverables/DARNA-Offline-2026-12-02.zip` (32,385,232 bytes). It includes the new compiled section and local film. Node.js 24 is required to run its local server; no npm installation or internet is required for the prepared build. Earlier measured live latency limitations are not claimed resolved by this UI change.

## GSAP and cleanup delivery — 1 December 2026 (superseded)

Deployment: `dpl_9TNz3XMR25Vp6SdsMkyE6QN2Biaz` (`darna-real-estate-2du79dd9k-addiztech.vercel.app`), aliased to the public website. The below-banner introduction, section headings and Property, Refined steps now have short GSAP word entrances. Step borders draw in blue and indices gain the accent color. Text remains readable before scripting, is split only on entry and restored after completion/resize; reduced motion skips the effect. Existing banner geometry, character motion and photo clipping are preserved.

Removed 115 unused source assets (61 compiled Next scripts, 43 RSC payloads, nine old fonts, two unused logo masks), totaling 5,523,404 bytes, as well as the unused motion bootstrap/persona file. Removed 1,421 embedded legacy scripts and 43 obsolete framework routes. All 29 used raster source images remain. Builds reset only the verified project output and remove 22 intermediate modules/styles (about 2.1MB). The linked project's CDN and Data caches were successfully purged using the Vercel CLI; personal browser data was not touched.

Local verification passed text/step motion at 390/1440px, stable height, single playback, reduced motion, the existing image/banner motion matrix, five Home widths and eight interior-page functional checks. Live 43-route, Contact storage/refresh, rental and ordinary HTML checks passed. Normal-motion live tests verified the intro/steps at 390/1440px; intermittent delivery delays remain (mobile DOMContentLoaded 19.524s in one sample, desktop 3.859s). Two earlier normal-navigation attempts timed out, and a later reduced-motion full-load wait also timed out. Reduced-motion behavior passed locally; the specific live reduced-motion full-load check remained incomplete. This is functional verification, not a claim that live latency is resolved. See `reports/section-motion-check.json`, `reports/live-section-motion-check.json`, `reports/source-cleanup.json`, `reports/build-cleanup.json` and `reports/cache-refresh.json`.

Updated offline ZIP: `deliverables/DARNA-Offline-2026-12-01-motion.zip` (32,386,136 bytes). Its local server passed all 43 routes, ten page types and new GSAP steps with external-origin requests blocked. Node.js 24 is required; the prepared build requires no internet or npm installation to run.

## Local-assets delivery — 1 December 2026 (superseded)

Deployment: `dpl_5mRWjM54PeqW3mw7Ph6egxjAGqAP` (`darna-real-estate-65xnw00dr-addiztech.vercel.app`), aliased to the public website above. All 460 rendered class names now use `drn-`, with matching runtime selectors, React output, styles and fresh hashed URLs. Asset paths and branding are preserved. The three Home article photos now receive their downloaded local sources before responsive variants are generated.

The static asset check resolves 168 display-resource URLs to local files/aliases across 43 pages, with zero missing image sources or external dependencies. Five Home viewport layouts, interior filters/dialogs/forms, menus, sliders, supplied motion and reduced motion passed after the namespace conversion. Live verification passed all 43 URLs, Contact storage/refresh, RSC and four rentals; six page responses match the local build. The three previously missing article photos decode on the public site, with zero external-origin requests or browser errors. See `reports/local-assets-check.json`, `reports/class-migration.json`, `reports/live-assets-check.json` and `reports/final-route-check.json`.

The ready-built offline package is `deliverables/DARNA-Offline-2026-12-01.zip` (37,520,383 bytes, ignored by Git and Vercel upload). Its 43 routes and ten browser page types were checked using its own local server with all external-origin requests blocked; all passed. ZIP validation found no credentials, Git metadata, Vercel identity or node_modules. Extract and run `Start-Darna.cmd` with Node.js 24 already installed; no npm installation or internet connection is needed for the included build. The source build dependencies are needed only for editing/rebuilding. See `reports/offline-check.json`. No new speed score is claimed for this change; earlier timings describe their recorded delivery/connection.

## All-page delivery — 30 November 2026 (superseded)

Deployment: `dpl_CuZCGwdSfUaUcfpJcN6EubgDnfzm` (`darna-real-estate-5ibgixb6j-addiztech.vercel.app`), aliased to the public website above. All 43 pages now omit the old Next runtime. Interior pages request two JavaScript modules and one stylesheet, down from 28–37 scripts and 13–22 stylesheets. Home remains one script. The shared React module keeps the authored interactive components, with no recoverable hydration errors in testing. Static, hashed WebM delivery returns HTTP206 and immutable caching; compatibility video aliases are also cacheable. About's initial poster is preloaded, so its banner displays before video playback.

Local checks passed for five Home viewport sizes, eight interior page types at mobile/desktop widths, menus/Escape, search/filter results, profile/property/press dialogs, blog pagination/singles, neighborhood guides, Services tabs, team carousel, supplied motion, delayed images and reduced motion. Live checks passed all 43 URLs, RSC, four rentals, Contact validation/storage/refresh, stable quote height and video byte ranges. Seven main page HTML responses were byte-compared with the tested local build. Eight main routes made zero external-origin requests without external-domain blocking.

In this live run, DOMContentLoaded ranged from 936ms to 2380ms. This is an initial DOM milestone on the test connection, not all media decoded or field data. Detailed timings are in `reports/loading-verification.json`. A separate fresh simulated Mobile Home Lighthouse performance audit scored **72**, with LCP 2.5s, TBT 870ms and CLS 0.001. The approved animated banner still has significant simulated main-thread cost; this update does not achieve 100. Summary: `reports/loading-summary.json`. Earlier 97/100 scores below describe a superseded, pre-GSAP delivery.

Generated `public/` files are excluded from CLI upload and rebuilt on Vercel. Credentials and personal browser profiles are excluded.

## Git integration status

GitHub `main` is pushed successfully using the owner's saved Git credential. Connecting this repository through Vercel's GitHub integration returned: `You need admin or write access to the repository "Real-Estate" to link it.` The CLI Vercel identity is `ahmedrajpoot2582-cloud`; its GitHub app connection does not currently grant this repository access. Consequently automatic deployments on Git pushes are not configured yet. The live deployment itself is complete and can be updated manually with `vercel deploy --prod --scope addiztech`.

To enable automatic deployments, grant Vercel's GitHub integration access to `ar0207493-ar/Real-Estate`, then connect that repository in the Vercel project's Git settings. No access restrictions were bypassed or account connections changed during deployment.

Credentials and `.vercel/` linking data are ignored by Git. Private source caches and local logs are excluded from this repository.

## Performance update — 30 November 2026

Production deployment: `dpl_2n57rRhaPxi2yhZBQb29T9oqxr4n` (public alias above). Home loads one 13.1KB script instead of 33 scripts; CSS dropped from 525KB to 62KB. Compact styles are inline to establish geometry before lazy images load. Viewport metadata precedes responsive image preloads; mobile does not download the desktop banner. Distant section rendering is deferred with remembered sizes; label canvases keep contrast explicit. The 27 unchanged JPEG fallback URLs are 49% smaller in total.

Fresh Home Lighthouse: Mobile 97, Desktop 100. Accessibility, Best Practices and SEO are 100 on both. Mobile LCP is 1.9 s, CLS 0. Exact settings, timings and earlier-delivery diagnostic runs are in `reports/performance-summary.json`. Mobile 100 is not claimed; scores can vary between lab runs. The public Google PageSpeed API returned quota error 429, so these are Lighthouse measurements of the public site.

Five responsive sizes, all 43 direct routes, RSC, rental filtering, menu/Escape, both story directions, reduced motion, stable quote height and Contact validation/storage/refresh were verified. Contact stores on the visitor’s device and does not send email.

## Supplied motion replacement — 30 November 2026

Supplied-motion deployment (superseded): `dpl_3rHYznddcF6HWSKauChMPY66W33B`. Replaced old photo fade/zoom entrances with the supplied 1.2-second power3.inOut polygon reveal. Home DARNA/LIVING uses GSAP SplitText chars: opacity 0, y 30, duration 0.5, stagger 0.03, back.out(1.7). Original glyph positions are measured before splitting and restored on completion/resize. Libraries are self-hosted in the generated bundles. Home now includes the requested GSAP plugins, so the prior 13KB bundle size and Lighthouse measurements above are historical. No new Lighthouse score was claimed for this motion revision.

Photos load ahead of entry and are clipped only when loaded. Removed section content-visibility gating. Known old image entrance styles are neutralized, while logo, header, layered villa, hover overlays and interactive directional photo layers retain their behavior. React-page photos start after their nodes hydrate, independently of unrelated video/image downloads. Reduced motion and unloaded photos remain visible. Main page shells match the tested local build. Validation is recorded in `reports/motion-check.json` and `reports/performance-regression.json`.

Final live motion spot checks passed in fresh browser sessions for Home, About, Services and Agents; see `reports/live-motion-check.json`. The local full motion matrix is in `reports/motion-check.json`. An earlier repeated-navigation test hit an intermittent live timeout, so the update does not claim to resolve every delivery/network delay.
