# Documentation site

This folder contains the [documentation site](https://vanam-san.github.io/wails-template-vue-tailwind/), built with Astro Starlight. The desktop app doesn't use it. If you generated an app from the template, you can delete this folder and `.github/workflows/docs.yml`.

## Run it

Install Bun 1.4.5 and Node.js 24 or 26, then run these commands from `website/`:

```sh
bun install --frozen-lockfile
bun run dev
```

Open the address Astro prints, including the `/wails-template-vue-tailwind/` path. Before submitting a change, run `bun run typecheck` and `bun run build`. The build fails on broken internal links.

## Where pages come from

| Site section | Edit |
| --- | --- |
| Home, Getting started, Features | `src/content/docs/` in this folder |
| Guides | `docs/*.md` |
| Reference | `docs/generated/*.md` |
| Project | `CHANGELOG.md`, `CONTRIBUTING.md`, and `SECURITY.md` in the repository root |

`scripts/sync-docs.mjs` copies the last three groups into the site before each dev run and build. New files in `docs/` and `docs/generated/` appear in the sidebar automatically. Restart `bun run dev` to pick up edits to them.

## Analytics

The site can use [Umami](https://umami.is/docs). Create a website in Umami with the domain `vanam-san.github.io`, then copy the script URL and website ID from its tracking code.

- **GitHub Pages:** add `PUBLIC_UMAMI_SCRIPT_URL` and `PUBLIC_UMAMI_WEBSITE_ID` as repository variables under **Settings > Secrets and variables > Actions > Variables**. Run the **Documentation site** workflow to apply them.
- **Local builds:** copy `.env.example` to `.env` and fill in the values.

Both values are visible in the published page. Leave both empty to turn analytics off. The tracker runs only on the live domain, respects Do Not Track, and leaves out URL search parameters.

## Deployment

In the repository's **Settings > Pages**, set **Source** to **GitHub Actions**. After that, changes to the documentation on `master` deploy automatically. Pull requests build the site without deploying it.
