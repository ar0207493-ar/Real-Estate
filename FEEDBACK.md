# Darna implementation feedback

## 28 November 2026 — performance correction

User reports that the live site is slow/unusable and provides PageSpeed screenshots showing mobile Performance 66 and desktop 81. They ask for a target of 100. Preserve the approved design, responsive layouts, meaningful animation, local/own-domain assets and working Contact/property/article interactions while addressing actual loading costs. A score is reported only from a completed audit, with no promise that independent future runs are identical.

Diagnosis: Home was loading 33 script files and about 20 stylesheets, including an unnecessary full application runtime and stale source-image preloads. Page HTML/image aliases went through an uncached server function; original-size photos were delivered for tiny image slots. A fresh Lighthouse mobile baseline measured Performance 60, FCP 1.6s, LCP 4.8s, TBT 640ms, CLS 0.001 and Speed Index 6.1s. The discrepancy from the supplied screenshot reflects a separate measured run.

Implementation: CDN page shells for all 43 routes, separate RSC routing, immutable hashed image/CSS/JS assets, correctly sized WebP content images and AVIF hero images, actual-hero and font priorities, removal of unused source preloads, delayed offscreen video loading and reduced CSS. Home's static content now has a roughly 13KB progressive-enhancement script instead of full Next/React hydration. The script preserves menu focus/scroll locking, header contrast/morph, exact authored banner text positioning, viewport entrances, directional queued story photo transitions, working links and honest form notices. Accessibility fixes include matching control names and improved muted-text contrast. Robots, sitemap and descriptive article links address SEO findings.

The other pages keep their existing stateful interactions; their static shells and image delivery are improved rather than replaced. Header/hero imagery and visible design remain the approved Darna direction. The original authoring copy at port 4176 remains separate; the GitHub/Vercel checkout is the source of the performance deployment.

## 30 November 2026 — final verification

All five responsive layouts passed: 390×900, 768×900, 1440×900, 1903×900 and 900×480. Menu/Escape, forward/back story images, visible decoded photos and article navigation passed without browser errors. The quote area reserves its largest story height; switching stories does not move the following section. Reduced-motion and Contact validation/local receipt storage/direct refresh passed against the public domain. All 43 direct page URLs, RSC, robots, sitemap and four rental results passed; browser requests stayed on the same origin.

Further corrections: move hero/font preloads ahead of inline styles, avoid an initial forced layout in the header, and split animated Why text only on entry. Non-Home CDN JPEG fallbacks are compressed without changing their MIME type or React URLs. The last completed Lighthouse scores and exact metrics are saved in reports/performance-summary.json; scores vary with the lab run and are not a claim about field data or every page.

The first content-visibility experiment exposed contrast calculation problems in skipped labels. Their matching light canvas is now explicit; viewport rendering is retained only with the same responsive and accessibility checks.

Final stylesheet correction: inline the compact Home stylesheet once rather than applying lower-section styles asynchronously. Late section geometry let browser lazy images start too early and compete with the hero/font on slow connections. This also removes the duplicate style parse and layout. The final audit summary refers to this delivery revision.

Viewport metadata stays before responsive preload hints. A mobile browser check confirmed that the wide desktop banner is not fetched on mobile.
