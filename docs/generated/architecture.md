# Generated architecture overview

This repository is a template for a Wails v3 desktop app. Wails initializes the
app from the template, fills in the Go module path, and generates TypeScript
bindings for the registered Go service.

```mermaid
flowchart LR
    Template["Template sources and template.yaml"] -->|wails3 init| App["Generated Go and Vue app"]
    App --> Main["Wails application"]
    App --> Vue["Vue app in the native webview"]
    Main -->|registers| Service["Go GreetService"]
    Service -->|binding generation| Bindings["Generated TypeScript bindings"]
    Vue --> Form["Greeting form and useGreeting"]
    Vue --> UI["Components and Checklist views"]
    UI --> Primitives["Local shadcn-vue wrappers and Reka UI"]
    Form --> Wrapper["App-owned greeting wrapper"]
    Wrapper --> Bindings
    Bindings <-->|Wails runtime and webview IPC| Service
    Vite["Vite dev server"] -->|development assets| Vue
    Bundle["Vite production bundle"] -->|embedded in executable| Main
    Main -->|production asset server| Vue
```

The greeting composable checks for blank input and tracks the active request.
The Go service trims and validates the name independently and returns either a
greeting or an error. The Components and Checklist views keep their state in
Vue, while the webview stores the selected theme in local storage.

Docker Compose runs the Linux desktop in Xvfb and exposes it through noVNC.
The browser viewer carries window pixels and input. Vite and Wails IPC stay
inside the container.

Sources include the [Go entry point](../../main.go.tmpl), [Go service](../../greetservice.go),
[Vue app](../../frontend/src/App.vue), [greeting composable](../../frontend/src/composables/useGreeting.ts),
[wrapper template](../../frontend/src/services/greet.ts.tmpl), [Vite configuration](../../frontend/vite.config.ts),
and [Compose configuration](../../compose.yml). See the [architecture guide](../ARCHITECTURE.md)
for a source map and greeting walkthrough.

## Documentation site

The site in `website/` is separate from the desktop app.

```mermaid
flowchart LR
    Docs["docs/, changelog, contributing, and security Markdown"] --> Sync["website/scripts/sync-docs.mjs"]
    Sync --> Site["Astro Starlight build"]
    Pages["Home, setup, and feature pages in website/src/content/docs"] --> Site
    Vars["Umami repository variables"] -.->|optional| Site
    Site -->|docs.yml on master| Host["GitHub Pages"]
```

Sources include the [sync script](../../website/scripts/sync-docs.mjs),
[site configuration](../../website/astro.config.mjs), [head component](../../website/src/components/Head.astro),
and [documentation workflow](../../.github/workflows/docs.yml).
