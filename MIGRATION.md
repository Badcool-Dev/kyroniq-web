# KYRONIQ homepage handoff · V17

This package supplies three static homepages and a versioned asset directory. Use it to trial the design alongside the current site. The existing site still serves the product pages, demo and contact forms, legal pages and portal. The package makes no changes to DNS, databases or application services.

## Check the routes first

| Homepage | File in each build | Main demo link |
| --- | --- | --- |
| [English](https://kyroniq.ai/en-us/) | `en-us/index.html` | [English demo](https://kyroniq.ai/en-us/demo) |
| [Greek](https://kyroniq.ai/el-gr/) | `el-gr/index.html` | [Greek demo](https://kyroniq.ai/demo) |
| [Bulgarian](https://kyroniq.ai/bg-bg/) | `bg-bg/index.html` | [Bulgarian demo](https://kyroniq.ai/bg-bg/demo) |

Preserve the current language selection at `/` and the trailing slash on the three homepages. Confirm each URL and canonical address with the site owner, especially Greek routes that omit the locale. Keep every other route with its current handler, including `/en-us/modules` and the [sign-in portal](https://portal.kyroniq.gr/).

## Test privately

1. Extract the ZIP. From the directory containing this guide, run `python -m http.server 4173 --bind 127.0.0.1 --directory staging`. Open [the English preview](http://127.0.0.1:4173/en-us/) and use the language menu. A directory listing at the root of this test server is expected.
2. On the company's test host, map the three exact paths and the matching `assets/kyroniq-…/` directory. Serve these HTML files as complete pages. A CMS may need a route or template change. Avoid placing these documents inside a second header, script bundle or page layout.
3. Restrict access to staging. It carries a concept credit and a `noindex,nofollow` directive. That directive alone leaves the pages publicly accessible if the host is open.
4. Links to the portal and forms point to the existing company sites even on staging. Test submissions only with an approved test destination. Confirm the form reaches the right recipient and that the right team owns follow-up.

## Acceptance checks

- Review copy, screenshots, translations and brand permissions with the product owner. The approval, model and deployment examples use sample data. The optional planner copies or downloads a brief locally. It does not send the text to the demo form.
- On a laptop and phone, test keyboard navigation, the language switch, product tour, Microsoft 365 dialog, approvals, deployment panel, guide links and browser Back. Check `#guide-security` on a fresh page load.
- Open Platform, move to Solutions and back, then use the arrow keys and Escape. Check for one highlight and one visible menu. Reopen with Down and check that focus enters the menu.
- Pause the background with the control beside the horizon, then resume it. With reduced motion enabled, verify that the sky stays still and the control disappears.
- Verify that demo, contact, sign-in and policy links open the intended destinations in each language. Confirm that existing deep links, redirects, cookies and signed-in sessions still behave as expected.
- Test with scripts disabled. The static headline, demo link and localised product index should be usable. Check for blocked fonts, SVGs or scripts under the host's security headers. Fix incompatibilities before launch.
- Preserve the company's consent manager and analytics rules. The package adds no tracking tags. If measurement is required, connect approved tracking through the host's consent flow. Use `[data-link="demo"]` for clicks and confirm actual submissions at the form. Exclude planner fields from capture.
- Compare load time, layout stability and interaction latency with the current homepage on the same connection. Serve compressed text assets, revalidate HTML and cache versioned assets. Verify HTTPS, canonical tags, language alternates, sitemap and server indexing headers.

## Release and rollback

1. Save a restorable copy of the old three pages, routing rules and template settings. Record the current asset path.
2. After approval, publish only the versioned directory under `production/assets/` first. Keep its name and location. Switch only the three homepage handlers to their matching HTML in `production/`. Leave the rest of the web root intact. This build removes the visible concept credit and enables indexing.
3. Refresh the three HTML cache entries. Repeat the checks above, including the first journey from a homepage to its demo form. Keep the previous assets available.
4. If any critical check fails, restore the previous handlers and pages, refresh those cache entries again and verify the old homepages, sign-in and demo links. Retain the new asset folder until any previously cached new pages expire.

Rebuild from the [source repository](https://github.com/Badcool-Dev/kyroniq-web) with `npm ci` and `npm run handoff`. Change links in `docs/site.js` or `docs/topics.js` and regenerate both builds together.
