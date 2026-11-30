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

## 30 November 2026 — live loading complaint and diagnosis

Confirmed user feedback: the Vercel live site feels very slow and the arrow-image section appears blank. The user specifically asks for the reason.

Confirmed findings: all four arrow images render locally and loaded in a repeat live browser test. One initial live navigation timed out after 30 seconds; a repeat reached DOMContentLoaded in 754ms. Direct live HTML fetched in about 400ms and its small script in 91ms. The individual cause of that intermittent timeout is not established. Home combines content-visibility:auto with loading=lazy images; there is no visible image loading fallback. This can leave reserved image space white during delayed delivery (an explanation consistent with the screenshot, not proof of a permanently hidden section).

About/Services/Agents/Blog still load 32/34/37/32 scripts respectively, around 1310/1415/1539/1335KB uncompressed, plus 16–22 stylesheets. Home alone uses the lightweight runtime. The 2,840,467-byte film is delivered through an alias endpoint with Cache-Control:no-store and an edge MISS; a browser transfer took about 3 seconds. The previous Home Lighthouse score does not establish full-page scroll readiness or the performance of every route. No functional code or production deployment was changed during this diagnosis.

## 30 November 2026 — supplied replacement motion

Confirmed: remove the slow existing image entrance animations. Replace them with a GSAP polygon clip reveal: 1.2 seconds, power3.inOut, triggered on entry. Apply SplitText chars to the Home banner heading: opacity 0, y 30, duration 0.5, stagger 0.03, back.out(1.7). Keep reduced motion, offline/self-hosted assets and responsive banner geometry.

Implementation choice: reveal each loaded photo once; preload ahead of entry and keep unloaded/error/no-JS photos unclipped. Remove Home section content-visibility gating. Preserve interactive previous/next photo transitions and hover overlays. Split headline glyphs at their measured positions, then restore the original text so resize measurement remains valid. Other-page image motion is added after React hydration.

Replacement-motion checks passed locally at mobile/desktop widths, including resizing during the heading tween, restoration of the original accessible heading, all seven main content routes, delayed photo delivery, one-time image reveal, reduced motion and preserved Blog slider direction. Browser errors: none. Libraries are bundled from the installed GSAP package; no CDN script is requested.

Final motion verification: local matrix passes all seven main page types, mobile/desktop glyph restoration, resize during the character tween, slow images, React-ready enhancement before all media load, reduced motion and both photo-slider directions. Fresh-browser live checks pass Home, About, Services and Agents. An earlier repeated-navigation browser test hit an intermittent network timeout; it was not treated as a complete live pass. Home/About published HTML was byte-compared with the final local build.
