# RIZ-ONE

Rizwan Abdul’s portfolio runs on React, Vite and JavaScript. The guest terminal, puzzle and three project demonstrations run in the browser. The case studies use fixed examples. The only remote data request is for public GitHub repository metadata, cached for one hour. There is no API key or application server.

[Render](https://rizwan-portfolio-1asn.onrender.com/) · [GitHub Pages backup](https://rizwan1821.github.io/rizwan-portfolio/)

## Local development

Use Node 24 and npm. Run `npm ci`, then `npm run dev`. Open the address Vite prints. Keep the dependency lockfile in source control. No environment file is required.

| Change | Where to edit |
| --- | --- |
| Contact details, projects, credentials, humour | `src/data.js` |
| Page structure, splash, photos, guest terminal | `src/app.js` |
| Offline demo logic and puzzle | `src/logic.js` |
| Layout and typography | `src/style.css`, `src/fonts.css`, `src/local-fonts/` |
| Résumé, logos and photographs | `public/assets/` |
| Direct links and deployment paths | `vite.config.js` and the route handling in `src/app.js` |

Keep personal assets and third-party font rights separate from the repository's code license. The included TTFs identify as Signaturex Demo and Brunson. Helvetica is the first choice for body text on devices where it is installed. Verify actual rendered faces in browser developer tools after any font change. The optional browser test expects these specific family names.

## Check a release

Run from the repository root. Each build replaces the contents of `build/`.

```sh
npm ci
npm audit
npm test
npm run build
node tests/build.mjs /
npm run build:pages
node tests/build.mjs /rizwan-portfolio/
```

The static checks compare every original public asset and both font binaries against the build, and verify the entry pages, CSP and link paths. For a local Render preview run `npm run build` and `npm run preview`. For Pages run `npm run build:pages` and `npm run preview -- --mode pages`. Use the printed address including the base path.

### Browser checks

In a separate Python environment install Playwright with `python -m pip install playwright` and `python -m playwright install chromium`. Pass the local preview URL to `python tests/browser.py`. Set `CHROMIUM` only to use an existing Chromium executable. The same checks can run after publication.

```sh
python tests/browser.py https://rizwan-portfolio-1asn.onrender.com/ https://rizwan1821.github.io/rizwan-portfolio/
```

This tests desktop and mobile navigation, the splash, reduced motion, theme changes, rendered fonts, filters, demos, PDF transfer, terminal, CTF, four error messages, direct routes and overflow at seven widths. The script simulates GitHub API responses. For a real network check open each case study and use **Refresh public information**. Verify that each repository link reaches the intended project. Check the PDF visually in a browser with an embedded PDF reader. Review mobile Safari and Android Chrome on real devices when available.

## Publish after approval

1. Check the PR head, tests and current production commit. Record the live deployment and the existing response headers before merging. Keep the existing static site.
2. Merge into `main` once approved. Render watches `main`, runs `npm run build` at the repository root and publishes `build`. No start command is needed. If the merge already queued a deployment, monitor it. Otherwise use **Deploy latest commit** once after checking the SHA.
3. On GitHub use **Settings → Pages → GitHub Actions**. The single Pages workflow verifies both builds on pull requests. Only a push to main or a manual run on main can publish. The backup uses `/rizwan-portfolio/`. Preserve that prefix if updating URLs or adding routes.
4. Check the deployed SHA on both hosts. Open the root, reload a nested project URL, visit an unknown path and test the route back home. Check a fresh browser session for CSS, TTF, image and PDF failures. Run the browser tests above. A successful HTTP status alone can hide an application 404.
5. Record the date, SHA, deployment IDs and any failed checks in the PR.

### Response headers

The HTML contains a CSP and referrer policy for both builds. Apply the following response headers in the existing Render static site's **Headers** panel on `/*` after checking existing rules for conflicts. Keep the same-origin frame allowance for the PDF. GitHub Pages uses the document policies and its own host headers.

| Header | Value |
| --- | --- |
| Content-Security-Policy | `default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; connect-src 'self' https://api.github.com; frame-src 'self'; base-uri 'none'; object-src 'none'; form-action 'none'; frame-ancestors 'self'` |
| Referrer-Policy | `strict-origin-when-cross-origin` |
| X-Content-Type-Options | `nosniff` |
| X-Frame-Options | `SAMEORIGIN` |
| Permissions-Policy | `camera=(), microphone=(), geolocation=()` |

Verify with `curl -fsSI https://rizwan-portfolio-1asn.onrender.com/` and check the browser console and embedded PDF. Avoid long immutable caching on unversioned files such as `resume.pdf`. Never put secrets in frontend environment variables.

## Rollback

The pre-release Render site was running `a9d626d1123c6b51fcb3581df527cb0f3ce4cbc1` after a rollback. The GitHub branch started at `da0997af0305ff2dc3a1d28fc625f3cc6f927b28`. Check both again immediately before release.

1. If a release fails, pause further deployments. In the existing Render site's **Events**, select the last working deployment and choose **Rollback** if its artifact is available. Otherwise deploy the recorded working commit. Restore the previous response headers separately, especially if returning to the old app.
2. Check the working homepage and résumé. Confirm automatic deploy settings before resuming. A dashboard rollback can disable automatic deploys.
3. Revert the release PR through a new reviewed PR to keep Git history intact. Check build compatibility before merging the revert. The previous Pages app had a subpath issue, so retain a verified Pages artifact or fix its routing before republishing. Never force-push main.
4. Re-run the checks relevant to the restored version. Record the restored commit and cause before the next rollout.

[Render headers](https://render.com/docs/static-site-headers) · [Render rollbacks](https://render.com/docs/rollbacks) · [GitHub Pages workflow reference](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
