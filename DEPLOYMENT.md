# Production deployment

- Website: https://darna-real-estate-amber.vercel.app
- Contact: https://darna-real-estate-amber.vercel.app/contact
- GitHub: https://github.com/ar0207493-ar/Real-Estate
- Vercel project: `addiztech/darna-real-estate`
- Initial runtime commit: `cf04775f00911904554089ce75177811687a2072`
- Deployment: `dpl_HrrZdcWFSKLmQkXCAWvJ9PuNjT5j`

Production was deployed using the authenticated Vercel CLI. The public production domain loads without a Vercel sign-in. Direct HTTP checks passed for all 43 routes, RSC, saved property search and video byte ranges. Contact passed browser checks at five responsive sizes, including required fields, local receipt storage, menu/footer links and direct refresh. It does not send email; the form states this explicitly.

## Git integration status

GitHub `main` is pushed successfully using the owner's saved Git credential. Connecting this repository through Vercel's GitHub integration returned: `You need admin or write access to the repository "Real-Estate" to link it.` The CLI Vercel identity is `ahmedrajpoot2582-cloud`; its GitHub app connection does not currently grant this repository access. Consequently automatic deployments on Git pushes are not configured yet. The live deployment itself is complete and can be updated manually with `vercel deploy --prod --scope addiztech`.

To enable automatic deployments, grant Vercel's GitHub integration access to `ar0207493-ar/Real-Estate`, then connect that repository in the Vercel project's Git settings. No access restrictions were bypassed or account connections changed during deployment.

Credentials and `.vercel/` linking data are ignored by Git. Private source caches and local logs are excluded from this repository.

## Performance update — 30 November 2026

Production deployment: `dpl_2n57rRhaPxi2yhZBQb29T9oqxr4n` (public alias above). Home loads one 13.1KB script instead of 33 scripts; CSS dropped from 525KB to 62KB. Compact styles are inline to establish geometry before lazy images load. Viewport metadata precedes responsive image preloads; mobile does not download the desktop banner. Distant section rendering is deferred with remembered sizes; label canvases keep contrast explicit. The 27 unchanged JPEG fallback URLs are 49% smaller in total.

Fresh Home Lighthouse: Mobile 97, Desktop 100. Accessibility, Best Practices and SEO are 100 on both. Mobile LCP is 1.9 s, CLS 0. Exact settings, timings and earlier-delivery diagnostic runs are in `reports/performance-summary.json`. Mobile 100 is not claimed; scores can vary between lab runs. The public Google PageSpeed API returned quota error 429, so these are Lighthouse measurements of the public site.

Five responsive sizes, all 43 direct routes, RSC, rental filtering, menu/Escape, both story directions, reduced motion, stable quote height and Contact validation/storage/refresh were verified. Contact stores on the visitor’s device and does not send email.

## Supplied motion replacement — 30 November 2026

Current production deployment: `dpl_3rHYznddcF6HWSKauChMPY66W33B`. Replaced old photo fade/zoom entrances with the supplied 1.2-second power3.inOut polygon reveal. Home DARNA/LIVING uses GSAP SplitText chars: opacity 0, y 30, duration 0.5, stagger 0.03, back.out(1.7). Original glyph positions are measured before splitting and restored on completion/resize. Libraries are self-hosted in the generated bundles. Home now includes the requested GSAP plugins, so the prior 13KB bundle size and Lighthouse measurements above are historical. No new Lighthouse score is claimed for this motion revision.

Photos load ahead of entry and are clipped only when loaded. Removed section content-visibility gating. Known old image entrance styles are neutralized, while logo, header, layered villa, hover overlays and interactive directional photo layers retain their behavior. React-page photos start after their nodes hydrate, independently of unrelated video/image downloads. Reduced motion and unloaded photos remain visible. Main page shells match the tested local build. Validation is recorded in `reports/motion-check.json` and `reports/performance-regression.json`.

Final live motion spot checks passed in fresh browser sessions for Home, About, Services and Agents; see `reports/live-motion-check.json`. The local full motion matrix is in `reports/motion-check.json`. An earlier repeated-navigation test hit an intermittent live timeout, so the update does not claim to resolve every delivery/network delay.
