# Wails Vue Tailwind TypeScript

A Wails v3 desktop app template with a Go backend, Vue 3, TypeScript, Tailwind CSS v4, and editable shadcn-vue components.

**[Read the documentation](https://vanam-san.github.io/wails-template-vue-tailwind/)** · [Install the sample app](https://github.com/vanam-san/wails-template-vue-tailwind/releases/tag/v1.3.0) on Windows, Debian 13, or macOS

![Wails Vue Starter in dark mode showing a successful greeting from the Go service](docs/screenshots/starter.jpg)

## Create your own app

Install Go 1.26 or newer, Bun 1.4.5, Node.js 24 or 26, and the [Wails platform dependencies](https://v3.wails.io/getting-started/installation/). Put Go's executable directory on your PATH so your terminal can find `wails3`.

```sh
go install github.com/wailsapp/wails/v3/cmd/wails3@v3.1.0
wails3 doctor
wails3 init -n WailsVueStarter -t https://github.com/vanam-san/wails-template-vue-tailwind@v1.3.0 -mod example.org/wails/starter -productname "Wails Vue Starter"
cd WailsVueStarter
wails3 dev
```

Replace `example.org/wails/starter` with your own Go module path. Run `wails3 build` to build the executable in `bin/`.

Apps generated from a version with the documentation site include its source. You can delete `website/` and `.github/workflows/docs.yml` from your app.

## Guides

- [Development](docs/DEVELOPMENT.md): Docker, local template changes, and checks
- [Architecture](docs/ARCHITECTURE.md): source map and a request traced from Vue to Go
- [Build and release](docs/BUILD_AND_RELEASE.md): installers, signing, and template releases
- [Compatibility](docs/COMPATIBILITY.md): tested toolchains and dependency checks
- [Troubleshooting](docs/TROUBLESHOOTING.md): setup and integration problems
- [Documentation site](website/README.md): local preview, analytics, and deployment
- [Contributing](CONTRIBUTING.md), [changelog](CHANGELOG.md), and [MIT license](LICENSE)

README structure inspired by [Wails Template Vue](https://github.com/misitebao/wails-template-vue). Codex and OpenCode were used during development.
