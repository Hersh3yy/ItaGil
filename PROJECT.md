<!--
  PROJECT.md — the living map of this repo. One file to open and know where things stand.
  Maintained by the `project-map` skill. The assessment (status/issues/roadmap) is refreshed
  each session; the Diary at the bottom only grows. App-code changes need a green light;
  main is merged to only when sure.
-->
<!-- clickup_list: -->

# itamargilboa.com — map

**What it is** · The website of Amsterdam artist Itamar Gilboa — a Nuxt 3 rebuild of his old Joomla site, so he can update his own content and leave GoDaddy/Joomla behind. Biography, news, projects (his artworks), contact.
**Stack** · Nuxt 4.7 · Vue 3 · Tailwind 4 · VAMS CMS (was Strapi on DigitalOcean) · Resend email · Netlify
**Status** · 🟡 rough — it works and is deployed, but for a *public artist site* the two things that matter most are essentially absent: **SEO** and **image optimization**. Content is also client-only rendered, so search engines and social previews see blank pages. Small, clean codebase; all high-value fixes.
**Repo** · GitLab `Itamar_gilboa/itamargilboa` · work on branch `project-map-vams` (merge to `main` only when sure)
**Hosting** · Netlify (`starlit-figolla-325428.netlify.app`) · content + images on DigitalOcean (Strapi + Spaces)
**ClickUp** · not linked yet
**Last assessed** · 2026-09-09

---

## Run it

```bash
yarn install     # fresh clone — no node_modules yet
yarn dev         # nuxt dev
yarn build       # SSR build   ·   yarn generate = static
yarn lint
```
**Node:** none pinned (no `.nvmrc`/`engines`). Nuxt 3.8.2 targets **Node 18 or 20 LTS**; Node 22+/24 may warn on this older `@nuxt/*` stack (build verified on Node 24 this session — see diary). **Contact form** needs `RESEND_API_KEY` (500s without it); `RESEND_FROM_EMAIL`/`RESEND_TO_EMAIL` default to `gilboaitamar@gmail.com`. **Content** comes from VAMS (`https://app.use-vams.me`) through the server route `server/api/cms/[type].get.js`. It needs `NUXT_CMS_API_KEY` (Itamar's VAMS api_key) or every content request 401s. See `.env.example`.

**How the VAMS switch works:** the pages still read the Strapi shape (`{ data: { attributes } }`). The server route fetches `/api/entries/by-type/{slug}` from VAMS and reshapes each entry into that Strapi shape, so no template changed. It runs server-side so the key never reaches the browser, and caches each type for 60 s (stale-while-revalidate) so traffic never hits VAMS's 60/min API throttle. The VAMS side is `ItamarWebsiteSeeder` + `strapi:import-itamar-website` on VAMS branch `itamar-website`.

## Status

A lean, tidy Nuxt 3 site. The email path is genuinely solid. But it's an artist's shopfront, and the shopfront isn't optimized: no per-page SEO, raw full-size images on the gallery/slideshow, and all content fetched client-side after load — so Google and link-preview scrapers see an empty shell. None of it is hard to fix; it's the highest-leverage work on the whole roster.

## Issues

Grounded in the audit (file:line). Highest-value first.

| Sev | Issue | Where |
|---|---|---|
| serious | **No SEO.** No `useSeoMeta`/`useHead` on any page; every page shares one global title/description. Project pages — the sellable content — have no unique title, OG, Twitter, or canonical. No sitemap/robots/JSON-LD. | all `pages/**` · `nuxt.config.ts:14` |
| serious | **Content is client-only.** All Strapi data is `$fetch`ed in `mounted()`, so the SSR HTML is empty (`index.vue` literally renders `<h1>Hello</h1>`). Crawlers and social scrapers see nothing — the root cause under the SEO gap. | `biography.vue:18` · `news.vue:53` · `projects/index.vue:29` · `projects/[slug].vue:52` · `landing-slideshow.vue:79` |
| serious | **Images unoptimized.** No `@nuxt/image`; every artwork is a raw `<img>` pulling full-res originals from Spaces — no `lazy`, dimensions, WebP, or `srcset`. The lightbox loads the same full-size file as the thumbnail. | `image-gallery.vue:4,11` · `landing-slideshow.vue:9` · `news.vue:14` |
| warning | **Accessibility:** slideshow `alt="Slide Image"` and biography image has no alt; all social icons say `alt="Instagram Icon"` (copy-paste); clickable `<div>`/`<p>` for nav (no keyboard access to the lightbox). | `landing-slideshow.vue:9` · `biography.vue:5` · `social-media-icons.vue:7,10,13` · `image-gallery.vue:3` |
| warning | **Silent contact-form failure** — a network error is swallowed by `console.log` and the user still sees nothing (only "Thank you!" on success). No honeypot / rate-limit / spam guard. | `contact-form.vue:55` · `server/api/send-email.post.js` |
| cleanup | **Dead code:** `sortedApiSlides` (unused + calls an unimported `partition`, would throw); `lodash.partition` dep declared but real imports use hoisted `lodash`; a `gtag.client.js` with a `new DataTransfer()`-instead-of-`new Date()` bug while Umami is already the analytics; stray backtick in `news.vue:13`; unused `.font-open-sans`. | see audit |
| cleanup | Render-blocking `@import` of full Font Awesome ×3 + Google Fonts ×2 for ~2 glyphs; stale README (SendGrid/Netlify-Functions paragraph). *(Fixed this session: CMS base URL centralised to one env var; `.netlify/state.json` untracked + gitignored.)* | multiple |

## Guide

- **Layouts (2):** `default.vue` (sidenav + content, inner pages), `slideshow.vue` (full-screen landing). No `app.vue`.
- **Pages (6):** `/`, `biography`, `news`, `contact`, `projects/index`, `projects/[slug]`.
- **Data:** client-side `$fetch` in `mounted()` (Options API) to Strapi collections `ig-biography`, `news-articles`, `ig-projects`, `ig-landing-page-slideshow-images`. No `useAsyncData`, no caching, no types. Strapi is public (no token); images from DO Spaces.
- **Email:** `server/api/send-email.post.js` — validates input, escapes HTML, Resend key is correctly server-only (`runtimeConfig`, not `public`). The strongest file in the repo. SendGrid migration is clean (only a stale README line remains).

## Hard parts

### Why the site is invisible to Google

🔭 **What it does** — Every page fetches its Strapi content inside Vue's `mounted()` hook, which runs **only in the browser, after** the page has loaded. So the HTML the server sends (and that Googlebot, and Facebook/LinkedIn/WhatsApp link-preview scrapers, actually read) is an empty shell — the homepage is literally `<h1>Hello</h1>`. The artwork only appears once JavaScript runs, which crawlers and scrapers largely don't wait for. No amount of meta tags fixes this while the content arrives client-side.

⚖️ **Why this way** — The fix is to fetch on the *server* with Nuxt's `useAsyncData`/`useFetch` so the content is baked into the delivered HTML, then add `useSeoMeta` per page (title, description, `ogImage` = the first artwork). SEO tags and server-rendered content are two halves of one fix; doing either alone is half a bridge.

🗣️ **Say it to a senior** — "Content is fetched in `mounted()`, so the SSR HTML is empty and crawlers see nothing — I'd move the fetches to `useAsyncData` and add per-page `useSeoMeta`, which is the single highest-ROI change for an artist's public site."

---

### The `lodash.partition` dead-dependency trap

🔭 **What it does** — `package.json` declares `lodash.partition`, but the code imports `lodash/partition` — a different path that resolves against the full `lodash` package (present only as a *transitive* dependency, reachable because `.npmrc` sets `shamefully-hoist=true`). So the declared dependency is dead weight, and the working import secretly relies on a hoisted package that could vanish on a clean/strict install.

⚖️ **Why this way** — Either import from the declared `lodash.partition` package, or declare `lodash` directly. Relying on hoisting is the kind of thing that works on your machine and breaks in CI.

🗣️ **Say it to a senior** — "The declared `lodash.partition` is unused; the real import pulls from a hoisted transitive `lodash`, so a strict install could break it — I'd align the dependency with the import path."

## Roadmap — near future

- [x] SEO + SSR together: content fetched on the server (`useCms`), `usePageSeo` per page (title, description, canonical, OG/Twitter from the artwork) — done 14 Dec, branch `seo-improvements` <!-- id:n1 -->
- [x] Images: `@nuxt/image` (Netlify Image CDN on Netlify, IPX locally) → WebP + `srcset` + lazy — done 14 Dec <!-- id:n2 -->
- [x] Accessibility: real alt text on artwork (slideshow, biography, gallery, news), gallery thumbnails are buttons so the lightbox opens from the keyboard — done 14 Dec <!-- id:n3 -->
- [ ] Fix the silent contact-form failure (surface errors to the user) <!-- id:n4 -->
- [x] Package-currency pass: Nuxt 4.7, @nuxt/image 2, Tailwind 4 (Vite plugin), ESLint 10 with @nuxt/eslint — done 14 Dec. Keep it current: `yarn outdated` each visit <!-- id:n5 -->

## Roadmap — far future

- [x] Sitemap + robots + JSON-LD (`Person` / `VisualArtwork`) structured data — done 14 Dec <!-- id:f1 -->
- [ ] Contact form: honeypot + rate-limit (README's own MVP TODO) <!-- id:f2 -->
- [x] Centralise the Strapi base URL in `runtimeConfig.public` instead of hardcoding in 5 files — done: `NUXT_PUBLIC_CMS_BASE_URL`, defaults to Strapi <!-- id:f3 -->
- [x] Replace the render-blocking Font Awesome CDN with inline SVGs (`UiIcon`); Carrois Gothic from the head with `display=swap`; Open Sans dropped — done 14 Dec <!-- id:f4 -->
- [x] One analytics stack: Umami stays, the Google Analytics plugin is gone — done 24 Dec <!-- id:f5 -->
- [ ] Remove the dead code: `sortedApiSlides`, the `lodash.partition` mismatch, unused assets, the stray backtick <!-- id:f6 -->
- [x] **Strategic:** move this site off Strapi onto **VAMS** (code done 2026-09-29, branch `vams-cms`; prod cut-over pending, see diary) — one CMS for all of Itamar's content, under your control, off GoDaddy. Base URL is already env-driven (`f3`); remaining work = seed VAMS with his entry types + content, then add a Strapi→VAMS response-shape adapter in the fetches <!-- id:f7 -->

---

## Diary

### 2026-09-09 — first map + grounded audit, then VAMS-wiring (branch `project-map-vams`)
- Fresh clone. Full frontend audit + a build check. Findings: it works, but the two things a public artist site lives on — SEO and image performance — are essentially absent, and content is client-only so crawlers see empty pages. The email/contact path is the strongest file. Clear dead code (`sortedApiSlides`, `lodash.partition` mismatch, a buggy GA plugin alongside Umami). Added this `PROJECT.md` + `.env.example`; untracked the committed `.netlify/state.json` scratch and gitignored `.netlify/`.
- **Green-lit change:** Hiren asked for a pullable branch wired to VAMS. Reality check — VAMS doesn't hold Itamar's website content yet and returns a different response shape than Strapi, so *pointing* at VAMS would render an empty site. Did the safe, demo-preserving half: **centralised the CMS base URL** (`NUXT_PUBLIC_CMS_BASE_URL`, defaults to Strapi) across the 5 hardcoded fetches + `nuxt.config`. The app now switches CMS with one env var; default stays Strapi so the client sees real artwork. True VAMS switch = seed VAMS + add a shape adapter (`f7`). `yarn build` green on Node 24 after the refactor.
- The SEO / image / a11y / dead-code improvements were **assessed only, not implemented** (per the "look but don't implement" ask) — they're the near-future roadmap.
- Node: no version pinned; Nuxt 3.8.2 wants 18/20 LTS. Build verified on Node 24.

### 2026-09-29 — moved off Strapi onto VAMS (branch `vams-cms`)
- Hiren reported the DigitalOcean Strapi went down and asked to connect the site to VAMS. At the time of checking, Strapi answered 200 again, so I snapshotted all four collections (1 biography, 13 news, 13 projects, 10 slides) into VAMS at `database/data/itamargilboa-strapi-snapshot.json`. The images live in the `bengijzel` Spaces bucket, which VAMS already uses, so no image moved.
- VAMS (branch `itamar-website`): `ItamarWebsiteSeeder` adds the four entry types with the same slugs and grants them to `itamar@gilboa.net`; `strapi:import-itamar-website` imports the snapshot, idempotent by `content.strapi_id`. 3 new tests, full suite 262 green. Checked on a scratch local Postgres too: 37 entries, re-run updates in place.
- Site: new `server/api/cms/[type].get.js` reshapes VAMS entries into the Strapi shape; the five `$fetch` calls now hit it. `cmsBaseUrl` moved from public to private runtime config, plus a new private `cmsApiKey`. Verified end-to-end in the browser against a local VAMS: landing slideshow, projects list and order, project detail, news order, biography all render.
- Hiren got approval to use VAMS. Ran the seeder and the import on the production VAMS database (37 entries; a re-run updated all 37 in place) and checked `app.use-vams.me` serves all four types with Itamar's key. Still to do: set `NUXT_CMS_API_KEY` on Netlify and deploy the site (the GitLab repo is read-only for Hiren).
- Local commits, not pushed: an atomic-design pass (`components/atoms|molecules|organisms`, `pathPrefix: false` so names stay; new `NavLink` and `SiteLogo` atoms; social icons from a list, which fixed the copy-pasted alts) and a package update within majors (Nuxt 3.21.11, Tailwind 3.4.19, ESLint 8.57.1, Resend 6.30). Skipped folding the two `parseText` copies and the two sort helpers together: they differ in small ways, and one shared version would need option flags.

### 2026-12-14 — SEO pass (branch `vams-cms`, ClickUp 123kjkdtqg4)
- Live check: one title and description on every page, no share cards, empty HTML (content loaded in `mounted()`), no robots or sitemap, full-size images.
- Four local commits: content fetched on the server through `composables/useCms.js` (an unknown project slug is now a 404); `usePageSeo` per page; `server/routes/robots.txt.js` and `sitemap.xml.js` (fixed pages + every project with its images), JSON-LD `Person` and `VisualArtwork`; `@nuxt/image` with WebP, `srcset`, lazy loading and alt texts. New public env `NUXT_PUBLIC_SITE_URL` (default `https://itamargilboa.com`).
- Checked in a browser against production VAMS: every page renders and hydrates without errors; the Food Chain page HTML now holds its text, title, description and 5 OG tags; its 20 images go from 6.9 MB of originals to about 0.9 MB of 640 px WebP, loaded lazily. A Netlify build (`NETLIFY=true`) writes the Image CDN allowlist for the bucket.
- Not pushed. Left: Search Console (needs Itamar), and the slugs `ig-project-1` to `-9` (renaming needs redirects).

### 2026-12-14 — packages current, faster first paint (branch `vams-cms`)
- Hiren: "task 0 is move to vams", "keep the frontend packages updated", then the frontend SEO work. ClickUp: task 0 `123kjkdtqty` (move the live site to VAMS); the SEO task `123kjkdtqg4` now waits on it.
- Packages, one commit each: minors; Nuxt 4.7 + @nuxt/image 2 (`.nvmrc` = 24, Nuxt 4.7 needs Node 22.22+ or 24.15+); ESLint 10 with @nuxt/eslint (flat config, lint clean; also: the contact form's Close button no longer submits, gtag sends `new Date()`, `lodash.partition` gone); Tailwind 4 as a Vite plugin (postcss, autoprefixer and the configs gone; checked side by side, same look).
- Frontend: Font Awesome replaced by inline SVG, font loaded from the head, the desktop menu is in the server HTML (no pop-in), project videos scale on phones (the live site scrolls sideways there).
- Lighthouse, mobile, Food Chain page: live 78 perf / 83 a11y / 8.0 MB / LCP 4.7 s; local production build 85 / 96 / 1.4 MB / LCP 3.5 s. Left: grey text contrast (a design choice), the Vimeo cookie.

### 2026-12-14 — SEO work on its own branch, reviewed
- Hiren: "make an seo improvement branch and make sure its changes are right"; no push. The 11 SEO and package commits moved to `seo-improvements`; `vams-cms` is back at `origin/vams-cms` (the plain VAMS switch, task 0).
- Every page compared with the live site (18 pages): same project order, slides, images per project and videos; text differs only where the data differs.
- The data differs more now: Itamar edited Strapi on 13 and 14 Dec (biography rewritten, news 13 to 15 items, 3 retitled). The VAMS re-import has to run right before the switch, and Strapi edits stop from then.
- An independent review found real issues, fixed in one commit: a VAMS outage gave every project a 404 (now 503), VAMS uploads (`ams3.digitaloceanspaces.com/bengijzel`) were not allowed through the image service, trailing slashes in canonicals, empty descriptions, an invalid VideoObject, the active menu colour, lightbox focus. Checked with a production build against a working and a failing VAMS.

### 2026-12-16 — the site follows the VAMS order (branch `seo-improvements`)
- The pages had their own sorting: news lowest number first, projects highest first, and order 0 last. VAMS numbers a dragged list from 0, so the item dragged to the top would have landed at the bottom. `sortByOrder` is gone: news, projects and slides show in the order of the list in VAMS.
- **Goes live only together with one renumbering in VAMS**, backup first: the imported numbers are still Strapi's (projects run the other way, three news items have 0, news 14 and 15 sit too low). Without it the project list is upside down.
- Checked with a production build against a local stand-in for VAMS: in the live order all three lists match the live site, and after a drag the top item is on top. All 18 pages hold every text, link, video and picture Strapi has. `vams-cms` still has the old sorting, so ship this branch, not that one.

### 2026-12-17 — live and new compared side by side (branch `seo-improvements`)
- All 18 pages captured from the live site and a production build, desktop and phone: same texts, pictures, links and videos, and the same layout on desktop.
- Two picture problems found and fixed. The gallery used the size prefix `xs:`, which @nuxt/image 2 ignores, so phones got pictures half as sharp as needed; sizes now start without a prefix (`100vw lg:50vw ...`). One scan of 282 megapixels (World of Plenty, picture 5) is too large for the image service and showed as broken; the new atom `ArtworkImage` shows the original file when resizing fails. Not tried on Netlify's image service.
- Pictures in the news and biography pages now keep their space free while loading (`original` on `ArtworkImage`), so the page no longer jumps: layout shift on news went from 0.56 (live, phone) to 0. The first news picture loads straight away.

### 2026-12-24 — ready for the first Netlify build (branch `seo-improvements`)
- The VAMS key was read in `nuxt.config.ts` at build time, so it was written into the server bundle; Netlify's secret scan stops such a build. `cmsApiKey` is now empty in the config and Nuxt fills it from `NUXT_CMS_API_KEY` when the server runs. So the variable must be available to Functions on Netlify, not only to builds.
- Google Analytics removed (it sets cookies, and the site has no consent question). Umami is the only tracking, same site id as the live site.

### 2026-12-25 — headings in the texts are visible (branch `seo-improvements`, not pushed)
- `### heading` came out in the same size as normal text (the class `text-bold` does not exist). `parseText` now makes it an `<h2>`, larger, with its own space, for project texts and the biography. No text uses one yet.
- Rule agreed with Hiren: VAMS stores values, this site decides how they look. So hints per field go in VAMS, formatting stays here.
- Checked with a production build: made-up headings on a project and the biography, desktop and phone; with today's content all 18 pages have the same markup as the live site.
