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
