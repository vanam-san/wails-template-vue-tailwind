# Generated technology and dependency inventory

## Toolchain and infrastructure

| Component | Version or constraint | Source |
| --- | --- | --- |
| Go | 1.26.0 in the generated module and 1.26.12 in CI and Docker | [Go module template](../../go.mod.tmpl), [CI](../../.github/workflows/ci.yml), [Dockerfile](../../docker/Dockerfile) |
| Wails | CLI v3.1.0 in CI and Docker. The generated Go requirement uses the initializer's Wails version or a configured local replacement. | [Go module template](../../go.mod.tmpl), [CI](../../.github/workflows/ci.yml), [Dockerfile](../../docker/Dockerfile) |
| Bun | 1.4.5 | [Frontend manifest](../../frontend/package.json), [Dockerfile](../../docker/Dockerfile) |
| Node.js | ^24.0.0 or ^26.0.0 declared. CI and Docker select 26.x without a patch pin. | [Frontend manifest](../../frontend/package.json), [CI](../../.github/workflows/ci.yml), [Dockerfile](../../docker/Dockerfile) |
| Task | Taskfile schema 3. Wails supplies the platform tasks and CLI integration. | [Taskfile template](../../Taskfile.tmpl.yml) |
| shadcn-vue CLI | 2.9.0 in the on-demand component generation command. The starter ships component source and a local stylesheet. | [Development guide](../DEVELOPMENT.md), [stylesheet](../../frontend/src/vendor/shadcn-vue.css) |
| Dependency checks | govulncheck v1.10.0, Syft v1.57.2, and Bun's bundled audit command | [CI](../../.github/workflows/ci.yml) |
| Template schema validation | check-jsonschema 0.35.0. CI retrieves the schema at the Wails CLI tag. | [CI](../../.github/workflows/ci.yml) |
| Docker base images | node:26-trixie-slim, oven/bun:1.4.5, golang:1.26.12-trixie. Image digests are unspecified. | [Dockerfile](../../docker/Dockerfile) |
| Linux desktop and packaging | GTK 4 and WebKitGTK 6.0 APIs. NSIS, noVNC, Xvfb, and the other apt packages use the available Debian versions. | [Dockerfile](../../docker/Dockerfile), [Compose](../../compose.yml) |
| CI runners | ubuntu-24.04, windows-latest, and macos-latest. Runner image revisions are unspecified. | [CI](../../.github/workflows/ci.yml) |

### GitHub Actions

Workflow references use these major-version tags. Exact revisions depend on
the tag at run time.

| Action | Reference |
| --- | --- |
| actions/checkout | v7 |
| actions/deploy-pages | v5 |
| actions/download-artifact | v8 |
| actions/setup-go | v7 |
| actions/setup-node | v7 |
| actions/upload-artifact | v7 |
| actions/upload-pages-artifact | v5 |
| anchore/sbom-action | v0 |
| oven-sh/setup-bun | v2 |
| peter-evans/create-pull-request | v8 |
| wagoid/commitlint-github-action | v6 |

## Frontend dependencies

The [manifest](../../frontend/package.json) declares exact versions for every
direct dependency. The resolved versions below come from the
[Bun lockfile](../../frontend/bun.lock), which also records the full transitive
graph and platform-specific packages. The manifest also overrides two
transitive lint-tool dependencies to patched versions: cross-spawn 7.1.2 and
minimatch 11.0.13.

| Scope | Package | Declared | Resolved |
| --- | --- | --- | --- |
| dependencies | @vueuse/core | 15.0.0 | 15.0.0 |
| dependencies | @wailsio/runtime | 3.1.0 | 3.1.0 |
| dependencies | class-variance-authority | 0.7.1 | 0.7.1 |
| dependencies | cn | 0.5.2 | 0.5.2 |
| dependencies | lucide-vue-next | 1.0.0 | 1.0.0 |
| dependencies | reka-ui | 2.11.0 | 2.11.0 |
| dependencies | tw-animate-css | 1.4.0 | 1.4.0 |
| dependencies | vue | 3.5.46 | 3.5.46 |
| devDependencies | @tailwindcss/vite | 4.3.5 | 4.3.5 |
| devDependencies | @types/node | 26.6.6 | 26.6.6 |
| devDependencies | @vitejs/plugin-vue | 6.0.11 | 6.0.11 |
| devDependencies | eslint | 10.15.0 | 10.15.0 |
| devDependencies | eslint-plugin-vue | 10.12.1 | 10.12.1 |
| devDependencies | prettier | 3.10.1 | 3.10.1 |
| devDependencies | tailwindcss | 4.3.5 | 4.3.5 |
| devDependencies | typescript | 5.9.3 | 5.9.3 |
| devDependencies | typescript-eslint | 8.73.0 | 8.73.0 |
| devDependencies | vite | 8.3.8 | 8.3.8 |
| devDependencies | vitest | 5.1.1 | 5.1.1 |
| devDependencies | vue-eslint-parser | 10.4.0 | 10.4.0 |
| devDependencies | vue-tsc | 3.3.14 | 3.3.14 |

## Documentation site dependencies

The [site manifest](../../website/package.json) pins Bun 1.4.5 and exact versions for
every direct dependency. The [site lockfile](../../website/bun.lock) records the
transitive graph. The manifest also overrides three transitive build dependencies to
patched versions: css-select 7.0.0, css-what 8.1.0, and domutils 4.1.2.

| Scope | Package | Declared | Resolved |
| --- | --- | --- | --- |
| dependencies | @astrojs/markdown-remark | 7.4.0 | 7.4.0 |
| dependencies | @astrojs/starlight | 0.43.4 | 0.43.4 |
| dependencies | astro | 7.5.3 | 7.5.3 |
| dependencies | mermaid | 13.0.0 | 13.0.0 |
| dependencies | sharp | 0.35.6 | 0.35.6 |
| devDependencies | @astrojs/check | 0.9.12 | 0.9.12 |
| devDependencies | starlight-links-validator | 0.27.2 | 0.27.2 |
| devDependencies | typescript | 5.9.3 | 5.9.3 |

## Go module checksums

The [Go module template](../../go.mod.tmpl) declares Wails as its sole direct
module requirement. The [checksum template](../../go.sum.tmpl) records the
module versions below. A checksum can describe the full module, its
go.mod file, or both. Go resolves the final build list when it initializes
and builds an app.

| Module | Recorded versions |
| --- | --- |
| dario.cat/mergo | v1.0.1 |
| github.com/adrg/xdg | v0.5.3 |
| github.com/anmitsu/go-shlex | v0.0.0-20200514113438-38f4b401e2be |
| github.com/armon/go-socks5 | v0.0.0-20160902184237-e75332964ef5 |
| github.com/bep/debounce | v1.2.1 |
| github.com/cloudflare/circl | v1.6.0 |
| github.com/cyphar/filepath-securejoin | v0.4.1 |
| github.com/davecgh/go-spew | v1.1.0, v1.1.1 |
| github.com/ebitengine/purego | v0.8.2 |
| github.com/elazarl/goproxy | v1.4.0 |
| github.com/emirpasic/gods | v1.18.1 |
| github.com/gliderlabs/ssh | v0.3.8 |
| github.com/go-git/gcfg | v1.5.1-0.20230307220236-3a3c6141e376 |
| github.com/go-git/go-billy/v5 | v5.6.2 |
| github.com/go-git/go-git-fixtures/v4 | v4.3.2-0.20231010084843-55a94097c399 |
| github.com/go-git/go-git/v5 | v5.13.2 |
| github.com/go-ole/go-ole | v1.3.0 |
| github.com/godbus/dbus/v5 | v5.1.0 |
| github.com/golang/groupcache | v0.0.0-20241129210726-2c02b8208cf8 |
| github.com/google/go-cmp | v0.6.0 |
| github.com/google/uuid | v1.6.0 |
| github.com/jbenet/go-context | v0.0.0-20150711004518-d14ea06fba99 |
| github.com/jchv/go-winloader | v0.0.0-20210711035445-715c2860da7e |
| github.com/kevinburke/ssh_config | v1.2.0 |
| github.com/kr/pretty | v0.1.0, v0.3.1 |
| github.com/kr/pty | v1.1.1 |
| github.com/kr/text | v0.1.0, v0.2.0 |
| github.com/leaanthony/go-ansi-parser | v1.6.1 |
| github.com/leaanthony/u | v1.1.1 |
| github.com/lmittmann/tint | v1.0.7 |
| github.com/matryer/is | v1.4.0, v1.4.1 |
| github.com/mattn/go-colorable | v0.1.14 |
| github.com/mattn/go-isatty | v0.0.20 |
| github.com/Microsoft/go-winio | v0.5.2, v0.6.2 |
| github.com/onsi/gomega | v1.34.1 |
| github.com/pjbgf/sha1cd | v0.3.2 |
| github.com/pkg/browser | v0.0.0-20240102092130-5ac0b6a4141c |
| github.com/pkg/errors | v0.9.1 |
| github.com/pmezard/go-difflib | v1.0.0 |
| github.com/ProtonMail/go-crypto | v1.1.5 |
| github.com/rivo/uniseg | v0.2.0, v0.4.7 |
| github.com/rogpeppe/go-internal | v1.12.0 |
| github.com/samber/lo | v1.49.1 |
| github.com/sergi/go-diff | v1.3.2-0.20230802210424-5b0b94c5c0d3 |
| github.com/sirupsen/logrus | v1.7.0 |
| github.com/skeema/knownhosts | v1.3.1 |
| github.com/stretchr/objx | v0.1.0 |
| github.com/stretchr/testify | v1.2.2, v1.4.0, v1.10.0 |
| github.com/wailsapp/go-webview2 | v1.0.19 |
| github.com/xanzy/ssh-agent | v0.3.3 |
| golang.org/x/crypto | v0.0.0-20220622213112-05595931fe9d, v0.33.0 |
| golang.org/x/exp | v0.0.0-20250210185358-939b2ce775ac |
| golang.org/x/net | v0.0.0-20210505024714-0287a6fb4125, v0.0.0-20211112202133-69e39bad7dc2, v0.35.0 |
| golang.org/x/sys | v0.0.0-20191026070338-33540a1f6037, v0.0.0-20200810151505-1b9f1253b3ed, v0.0.0-20201119102817-f84b799fce68, v0.0.0-20210124154548-22da62e12c0c, v0.0.0-20210423082822-04245dca01da, v0.0.0-20210615035016-665e8c7367d1, v0.0.0-20220715151400-c0bba94af5f8, v0.1.0, v0.6.0, v0.30.0 |
| golang.org/x/term | v0.0.0-20201126162022-7de9c90e9dd1, v0.29.0 |
| golang.org/x/text | v0.3.6, v0.22.0 |
| golang.org/x/tools | v0.0.0-20180917221912-90fa682c2a6e |
| gopkg.in/check.v1 | v0.0.0-20161208181325-20d25e280405, v1.0.0-20190902080502-41f04d3bba15, v1.0.0-20201130134442-10cb98267c6c |
| gopkg.in/ini.v1 | v1.67.0 |
| gopkg.in/warnings.v0 | v0.1.2 |
| gopkg.in/yaml.v2 | v2.2.2, v2.4.0 |
| gopkg.in/yaml.v3 | v3.0.1 |
