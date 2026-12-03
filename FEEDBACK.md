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

## 30 November 2026 — third-party and loading audit

Confirmed user request: test the slow live site and check whether third-party linked resources are loading. Read-only audit used fresh isolated browser sessions with no external-domain blocking. Eight main routes generated 494 observed HTTP requests; zero requests went to an external origin. All 43 rendered HTML files and 48 saved stylesheets had no external autoload references. GSAP/fonts/images are delivered from the Darna domain, not an external asset CDN.

This run reached DOMContentLoaded at Home 7.6s, About 15.9s, Services 9.6s, Agents 18.6s; these are initial DOM events, not all media loaded. Non-Home routes requested 28–37 scripts and 13–22 stylesheets. Video aliases returned Cache-Control:no-store, HTTP206 and edge MISS. Home connection establishment/queue before requestStart took 5.47s and About 7.15s on this test connection; do not assign that stall to a specific ISP, DNS provider or Vercel hop without more evidence. Real loading delays were reproduced without third-party resource requests. No production behavior was changed in this diagnostic task. Detailed measurements are in the ignored reports/network-diagnosis.json.

## 30 November 2026 — fix the diagnosed loading delays

Confirmed user direction: fix these issues quickly and make the site load promptly. Preserve the supplied heading/image motion and approved design.

Implementation: removed the legacy Next runtime from all published page shells. Interior pages now render the authored content on the server and hydrate only the header and interactive page components. Consolidate and prune styles, preload the shared module, and use identical responsive image attributes on server and client. About and Services preserve their approved content with native carousels/story tabs; discard frozen text masks and measured line wrappers so paragraphs remain legible and reflow on mobile. Services uses a full-width banner behind its header. Films share one content-hashed static WebM, use immutable caching and byte ranges, start only in view and pause offscreen; reduced motion waits for manual play. Old video aliases are cacheable static rewrites. No third-party display assets were introduced.

The build reports two JavaScript modules and one stylesheet per interior route instead of 28–37 scripts and 13–22 stylesheets; Home remains one script. This reduces application delivery cost. It cannot establish or eliminate the separate connection-establishment stalls measured in the earlier diagnostic run, and no new 100-point performance score is assumed.

Verification: local motion and functional checks passed, including eight interior page types at 390/1440px and five Home sizes. Live checks passed all 43 page URLs, Contact validation/storage/refresh, RSC and video HTTP206/cache headers. Eight main routes reached DOMContentLoaded in 0.936–2.380s on this run, with two scripts/one stylesheet on interior pages and zero external-origin requests. Main live markup matches the tested local build. A separate fresh simulated Mobile Home Lighthouse performance audit scored 72 (LCP 2.5s, TBT 870ms, CLS 0.001), so 100 is not achieved or claimed. Initial DOM timings and Lighthouse measure different things; the approved animated banner still has significant simulated main-thread cost. Details are in reports/loading-summary.json and reports/loading-verification.json.

## 1 December 2026 — repeat timing audit and article image defect

Confirmed request: test the live site again and report how long each page takes. The supplied screenshot shows blank Home article photographs. Run a read-only audit before making further site changes.

Completed 93 navigations covering all 43 routes. Ten main page types were measured three times each at desktop 1440×900 and mobile viewport 390×844, with fresh HTTP caches, normal motion and the same unthrottled test connection. The other 33 routes were sampled once on desktop. All routes returned HTTP200, with no page errors or external-origin requests. Record DOM timing separately from visible image/font readiness; neither means every below-fold image or video has loaded. Median and slowest samples must both be reported because outliers remain. Results: reports/page-load-summary-2026-12-01.csv and reports/page-timing-2026-12-01.csv; raw local diagnostic: reports/page-timing-diagnosis.json.

Confirmed defect: Home's three latest-article img elements have no src or srcset. Their titles are “Why natural light changes a room”, “The value of a flexible floor plan”, and “Make a smaller home work beautifully”. Waiting or shortening animation cannot load these images. This was missed by the earlier image check, which excluded empty currentSrc values. Scanning all 43 rendered pages found these three missing sources. About's additional scroll-audit pending images include unvisited horizontal slides; a focused retest rendered its first three advisor images, so pending images must not be mislabeled as permanently broken.

Loading remains inconsistent: a Blog photography article sample took 12.536s to visible-image/font readiness, then a focused fresh retest reached DOMContentLoaded in 0.886s. Mobile-layout Join reached 10.174s and Blog 9.434s in slow runs. These are observed samples, not fixed timings or proof of a particular ISP/server fault. No production code or deployment was changed during this audit.

## 1 December 2026 — downloaded assets and renamed classes

Confirmed user direction: display resources must be downloaded into the project, with no linked third-party dependencies, and class names must change. Preserve internal page navigation and approved design/motion. Existing downloaded photography, fonts, video and library bundles are reused; do not fetch assets from the original reference website.

Assigned the three Home article image sources from the local editorial data before image optimization. Added a final build conversion of all 460 rendered class names to `drn-`, together with matching inline/external CSS, React markup, dynamic selectors and node IDs. The converter preserves asset URLs, data attributes, custom properties and brand copy, then gives changed modules and styles fresh content hashes. This prevents cached pre-migration bundles from mixing with new page markup. Original authoring/export identifiers remain build input; the published runtime consistently uses the new names.

The all-page file check resolves 168 distinct display-resource URLs to local files/aliases, with no missing image source, missing generated file or external dependency. Image regression checks now reject empty currentSrc values instead of skipping them. Five Home viewport sizes, eight interior page types, menus, filters, dialogs, forms, sliders and supplied motion passed locally without browser errors. A ready-built offline package includes the local assets, authoring files and server; Node.js 24 is required to run it, but npm installation and internet are not required for the included build.

Final verification: the packaged local server passed all 43 routes and ten browser page types with external-origin requests blocked. ZIP validation found no credentials/deployment identity/Git history/node_modules. Production deployment `dpl_5mRWjM54PeqW3mw7Ph6egxjAGqAP` is live; all 43 URLs, Contact validation/storage/refresh, RSC, rentals and the three article images pass. Six main HTML responses match the tested local build. Browser errors and external-origin requests: zero. No new performance-score claim is made by this assets/class update.

## 1 December 2026 — animate the page and remove dead code/assets

Confirmed user direction: the Property, Refined section and copy below the banner feel static; use GSAP on the page, remove unnecessary code and unused images, and clear project caches. Keep the approved banner/header, responsive layout, downloaded assets and reduced-motion support. Personal browser data is outside this cleanup.

Added one-time 0.65-second GSAP word entrances on visible section headings, the below-banner introduction and step copy, with a capped 0.22-second stagger. Step rules draw in blue and indices gain the brand accent. Words are split only on entry and restored after the tween/resize; no section waits hidden for delayed animation. Replaced the previous native Why-copy animation with this shared GSAP module. The supplied banner character entrance and image polygon reveal remain.

Removed 61 unused compiled Next JavaScript files, 43 RSC payloads, nine obsolete font files and two unreferenced logo-mask SVG images, plus an unused motion bootstrap and legacy persona data. Removed 1,421 embedded legacy scripts and 43 unused framework routes. All 29 raster source images are still referenced by actual pages, data or interactive galleries and are retained. Builds now clear only the verified project output and prune 22 intermediate runtime files; the public site uses the final hashed modules/styles. Fresh hashes and a project-specific Vercel CDN/data cache purge are used for delivery refresh.

Local verification passes the new text/rule animation at 390/1440px, stable step heights, once-only entrance, reduced motion, all existing banner/image motion checks, five Home viewport sizes and eight interior-page functional checks. The all-page resource scan still resolves 168 local display-resource URLs without missing assets or remote dependencies. An extracted layout guard error was caught and corrected before publication.

Published `dpl_9TNz3XMR25Vp6SdsMkyE6QN2Biaz` and successfully purged the linked project's CDN/Data caches. All 43 live routes, Contact, rental data and ordinary HTML responses passed. Live normal-motion GSAP tests passed at 390/1440px, but latency remains inconsistent: one mobile DOM-ready sample took 19.524s, desktop 3.859s; earlier normal requests and a reduced-motion full-load wait timed out. Do not call this a loading-performance pass. The offline package passes 43 routes and the new GSAP step animation with outside network requests blocked. Preserve the latency limitation when reporting completion.

## 2 December 2026 — Home About section video and layout

Confirmed request: put video back into the Home About section shown in the screenshot, or change its UI. The screenshot shows tiny introductory copy above a very shallow media crop. Chosen implementation: restore a prominent local film and redesign only this section, preserving the established banner/header and lower page.

Added `authoring/home-about/section.html` and `scripts/home-about.css` with a two-column editorial introduction, readable Nanum/Jost typography, an About link, a large stable 2:1 desktop film frame and 4:3 mobile frame, a brief caption and three supporting notes. The existing downloaded property film is reused; no external media is requested. A local poster is shown before playback. The film starts muted when visible and pauses offscreen. A Play/Pause button preserves manual pause when scrolling away/back. Reduced-motion users start playback manually. The delegated Home button handler now excludes the film control so it does not navigate to Contact.

Local browser verification at 390/768/1440px confirms decoded moving video frames, advancing playback time, pause/resume, persistent manual pause, About link, stable media dimensions, no overflow, reduced-motion manual playback and zero external-origin requests/browser errors. Browser QA uses the current installed isolated runtime; the older runtime-specific test imports were updated. The all-page resource/file check passes 43 routes and 168 local display resources.

Published deployment `dpl_CWFuAjbYcR1v2KNTyJH3JGa8eryf`. The same video/control/responsive/reduced-motion matrix passed on the public site with no external media requests or browser errors. Local preview remains running at port 4180 as requested. The offline build is refreshed under deliverables/DARNA-Offline-2026-12-02.zip. This update does not claim to resolve all earlier connection delays.

## 2 December 2026 — heading characters and interactive house particles

Confirmed request: use SplitText chars on the banner heading with opacity 0, y 30, duration 0.5, stagger 0.03, back.out(1.7). Apply the supplied particle-scatter/return idea to the foreground house in front of the heading. User explicitly said continue.

The banner already uses those exact GSAP values; preserve measured glyph placement, the roofline layering and restoration after tween/resize. Added `scripts/house-particles.js` for the foreground villa: sample the existing downloaded photo with canvas getImageData, scatter nearby colored pixel tiles around a fine pointer, then interpolate each tile back with a frame-normalized 0.1 return factor. The underlying static photo remains intact; the overlay clears completely on settling. Work is capped at 2,800 active particles and a 1,600px sampling width, allocated only on first eligible interaction. requestAnimationFrame stops after settling. Resize, hidden tab and offscreen banner reset the canvas. Touch and reduced-motion modes skip the particle effect. All assets remain local.

Local browser checks at 1024/1440px verify sampled pixels, visible scatter, return to origin, idle loop stop, resize reset and no overflow/errors. Touch/reduced-motion skips pass. Existing banner character, resize, image-entry, slider and principal-page motion tests also pass. The visual screenshot shows the small pixel-scatter area on the villa's upper windows while preserving the full heading and original house.

Published `dpl_AykZT9eBm67e9GUANm8yboqAXQaf`. Public browser tests passed the same 1024/1440px scatter/return/resize matrix, touch/reduced-motion skips and zero errors. Published Home HTML matches the local build. The offline ZIP is refreshed, and the requested local server remains running on 4180. No new loading-speed score is claimed.

## 3 December 2026 — remove particles, smooth testimonial content, simplify About

Confirmed user feedback: remove the pictured house pixel effect; the pictured testimonial content should change smoothly; revise the pictured Home About/video section because it feels artificial. The screenshot of a testimonial establishes that “contact” refers here to that content transition, not a request to redesign the Contact page.

Removed the particle module, its initialization and its active regression script. The supplied banner character animation remains. Extracted testimonial behavior into scripts/testimonials.js: preload/decode the next photograph, fade outgoing text over 220ms, then fade/slide incoming text over 420ms while the photo completes its existing 650ms directional slide. Removed CSS !important opacity/transform overrides that prevented the text tween from rendering. Largest-slide grid height remains reserved; reduced motion switches directly; rapid clicks queue the last target.

Rebuilt the Home About section as a simple two-column local video and property-advice layout. Removed the generic “next chapter” heading, overlaid slogan and three disconnected taglines. Added concise Buying/Selling/Renting information, an About link and a quiet Play/Pause control. On mobile, text precedes the film. Existing downloaded footage is retained without adding external imagery or invented business claims.

Local tests pass at 390/1440px for real intermediate outgoing/incoming opacity, reverse/rapid clicks, stable height, and no particle canvas. Video/playback/manual pause/reduced motion pass at 390/768/1440px. Resource checks pass all 43 pages and 168 local display resources with no missing dependencies.

Published `dpl_2CVEzsciT1ZewoyARBfwTgAheQ7W`. The same quote-fade/removal tests passed live at 390/1440px and video controls passed live at 390/768/1440px, including reduced motion. All 43 URLs, rentals, Contact validation/storage/refresh and stable reduced-motion quote height pass. Browser errors and remote-origin requests: zero. Local preview remains running at port 4180; the offline ZIP is refreshed for 3 December.

## 3 December 2026 — remove film overlay button

Confirmed request: remove the pictured Pause film button. Removed the Home film overlay markup, its CSS and the unused custom toggle event handlers. Normal-motion video retains muted viewport autoplay, loop and offscreen pause. Reduced motion retains the native video controls for optional manual playback; the custom overlay button is gone. The section layout and content remain as approved.
