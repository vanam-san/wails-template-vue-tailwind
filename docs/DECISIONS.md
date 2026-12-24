# Decisions

- **Vue and Vite.** A client-rendered bundle runs in the Wails webview and embeds in the Go executable, with no SSR or Node.js at runtime.
- **Tailwind CSS v4.** The Vite plugin builds styles from one CSS token file. System fonts keep production assets local.
- **Local shadcn-vue components.** The CLI copies component source into the project, so apps can edit it. The starter uses `lucide-vue-next`. Upstream deprecates that package in favor of `@lucide/vue`, which the current CLI may add with new components.
- **Bun.** The manifest pins Bun, and CI installs from a frozen lockfile. Node.js runs the frontend tools.
- **Stable Wails.** The template targets v3.1.0. Use the matching CLI and runtime.
- **TypeScript bindings.** Wails selects TypeScript bindings when the template path or URL has a `-ts` name. Other paths emit JavaScript, which the same typed wrapper accepts. `wails3 generate bindings -ts` always selects TypeScript. The Wails v3.1.0 generator also emits a `typescript` key in `template.yaml`, but the release schema rejects it, so this template leaves it out.
- **Docker for local tools.** Compose runs a Linux webview in a virtual display. The host only needs Docker and a browser.
- **Starlight documentation site.** `website/` has its own manifest and lockfile, so its dependencies stay out of the app. It builds guide pages from `docs/` so each guide has one source. Wails cannot exclude template files, so generated apps include the site source and can delete it.
