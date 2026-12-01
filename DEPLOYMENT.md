# Production deployment

- Website: https://darna-real-estate-amber.vercel.app
- Contact: https://darna-real-estate-amber.vercel.app/contact
- GitHub: https://github.com/ar0207493-ar/Real-Estate
- Vercel project: `addiztech/darna-real-estate`
- Initial runtime commit: `cf04775f00911904554089ce75177811687a2072`
- Initial deployment: `dpl_HrrZdcWFSKLmQkXCAWvJ9PuNjT5j`

Production was deployed using the authenticated Vercel CLI. The public production domain loads without a Vercel sign-in. Direct HTTP checks passed for all 43 routes, RSC, saved property search and video byte ranges. Contact passed browser checks at five responsive sizes, including required fields, local receipt storage, menu/footer links and direct refresh. It does not send email; the form states this explicitly.

## Current local-assets delivery — 1 December 2026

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
