# Darna | دارنا

Real estate presentation website with 43 pages, original Darna editorial content, a property collection, advisor profiles and a responsive Contact page.

## Run locally

Node.js 24 is required. No runtime dependencies or external APIs are needed.

```sh
npm start
```

Open http://127.0.0.1:4180/. `npm run check` verifies the complete runtime; `npm run build` prepares static assets for Vercel.

## Vercel

Use the Other framework preset, `npm run build`, and the `public` output directory. The included Vercel configuration serves static assets through the CDN and routes page, image-alias and saved-data requests through a small Node function. Direct URLs, page refreshes, Next RSC payloads and video byte ranges are supported.

`site/` is the clean, prepared runtime export. Its manifest deduplicates image and video aliases: only independent architectural photography, Darna artwork and generated advisor avatars are served. Original reference-site images/videos, private caches, logs, credentials and personal browser data are excluded.

`authoring/` retains the authored JSX, CSS and content JSON used to produce this export. The supplied website began as production HTML/JavaScript rather than an original framework repository. These source files document the custom UI; the deployable runtime is already compiled and does not require the original local authoring environment. When changing authoring files, regenerate the prepared runtime in the authoring workspace and replace the clean `site/` export before deploying. Direct edits to exported CSS/runtime files are also deployed on the next push.

All property prices, addresses, advisor identities and contact details are sample presentation content. Contact enquiries are validated and saved on the visitor's device only; the page explicitly states that no email is sent. No online CRM, mail provider, tracking or account service is connected.

Photo credits are available at `/photography-credits.html` and in `authoring/photography-sources.json`. Original sites and stock photographers are not represented as Darna listings or team members.
