# Architecture

Go owns services and native integrations. Vue owns presentation, form state, and feedback.

```mermaid
flowchart LR
    A[Vue dashboard] --> B[TypeScript service wrapper]
    B --> C[Generated Wails bindings]
    C <-->|Webview IPC| D[Go GreetService]
    E[Vite dev server] -->|Development| F[Wails webview]
    G[Go executable with embedded Vite bundle] -->|Production| F
    F --> A
```

- **Bindings:** Wails generates a TypeScript client under `frontend/bindings/`, in a path that follows your Go module name. Regenerate it after changing a service. Manual edits are overwritten.
- **Development:** Wails proxies the local Vite server and watches Go files. Vite reloads Vue changes.
- **Production:** The executable serves the embedded contents of `frontend/dist/`.

## Where to make changes

| Change | Files to start with |
| --- | --- |
| Native window title, dimensions, or registered services | `main.go.tmpl` in the template and `main.go` in the generated app |
| Greeting text or server-side validation | `greetservice.go` and `greetservice_test.go` |
| Greeting form feedback or request state | `frontend/src/views/HomeView.vue` and `frontend/src/composables/useGreeting.ts` |
| Tab navigation or remembered theme | `frontend/src/App.vue` |
| Shared colors, typography, or UI primitives | `frontend/src/style.css` and `frontend/src/components/ui/` |
| Development port or Docker file watching | `Taskfile.tmpl.yml`, `frontend/vite.config.ts`, and `compose.yml` |

## Trace a greeting

1. The form in `HomeView.vue` calls `useGreeting`. The composable clears earlier feedback, rejects blank input, and ignores another submission while a request is pending.
2. The composable calls the `greet` wrapper, which imports the binding from `frontend/bindings/<go-module>/greetservice.js`. The `.js` extension names the runtime module that the generated TypeScript provides.
3. The binding calls `GreetService.Greet`. Go trims and validates the name again so the rule holds for every caller, then returns a greeting or an error.

`useGreeting` takes the greeting call as an argument, so `useGreeting.test.ts` can test the form logic without a desktop window. The Go tests call the service directly.

## State and components

The Components and Checklist tabs keep their state in Vue memory. Hidden tabs stay mounted, so their state lasts until the webview reloads. Only a theme the user selects is saved, in the webview's local storage.

The UI components apply Tailwind styles to Reka UI primitives. When you edit one, keep its forwarded props and events. `v-model`, dialog focus, and keyboard navigation depend on them.
