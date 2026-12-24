# Compatibility and dependency maintenance

This matrix applies to template release `v1.3.0`.

## Toolchain

| Component | Template requirement | CI baseline |
| --- | --- | --- |
| Wails | Wails v3 with matching Go module, CLI, and `@wailsio/runtime` versions | 3.1.0 |
| Go | 1.26.0 minimum in the generated module | 1.26.12 in native CI and Docker |
| Bun | Use the `packageManager` pin in `frontend/package.json` and commit `frontend/bun.lock` | 1.4.5 in native CI and Docker |
| Node.js | 24.x or 26.x per the frontend manifest | 26.x in native CI and Docker. 24.x is declared compatible. |
| Frontend | Vue 3, Vite 8, TypeScript 5.9, Tailwind CSS 4 | Exact resolved versions are in `frontend/bun.lock`. |

## Platforms

| Platform | Native CI runner | Installer built in CI | Platform requirements |
| --- | --- | --- | --- |
| Windows | `windows-latest` | x64 NSIS via Docker | Microsoft Edge WebView2. The installer includes its bootstrapper. |
| macOS | `macos-latest` | Universal DMG for Apple silicon and Intel | System WebKit. Native builds require Xcode Command Line Tools. |
| Linux | `ubuntu-24.04` | Debian 13 amd64 DEB via Docker | GTK4 and WebKitGTK 6.0. Native builds also require a C compiler, pkg-config, and development headers. |

CI covers template generation, frontend checks, Go tests, and native builds. Test installers manually on target systems. [Build and release](BUILD_AND_RELEASE.md#sign-and-test)

## Dependency updates

Install the Renovate GitHub App to receive weekly update pull requests for Bun dependencies in `frontend/` and `website/`, GitHub Actions, Docker images, and the Wails, `govulncheck`, and Syft pins. Updates require review. [Renovate configuration](../.github/renovate.json)

When upgrading Wails, update the CLI, Docker CLI, schema URL, and frontend runtime together. Then regenerate a sample app, review `go.sum.tmpl`, and update this matrix and any affected setup commands.

## Dependency checks

- `govulncheck ./...` scans for reachable known Go vulnerabilities on Windows, macOS, and Linux.
- `bun audit` checks the frontend lockfile, including development dependencies, on Linux. Both checks can fail CI, and both also run weekly.
- The `dependency-inventory` artifact contains a CycloneDX SBOM (`starter.cdx.json`) and `dependency-licenses.tsv`. They cover Go and frontend packages in the Linux workspace, including build-time ones. They may miss installer system libraries and packages specific to other operating systems, and they exclude `website/`. [Syft catalogers](https://oss.anchore.com/docs/guides/sbom/catalogers/)
- The documentation workflow runs `bun audit` on the `website/` lockfile when the site or its sources change.
- Maintainers review the license inventory for new licenses and entries marked `UNKNOWN`. CI reports missing license metadata in the run summary.
