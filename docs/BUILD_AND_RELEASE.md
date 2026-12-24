# Build and release

## Prepare your app

Run commands from the generated app root. Before distribution:

1. Set the name, company, reverse-DNS identifier, version, description, and copyright. The `-product*` flags of `wails3 init` fill in the initial platform assets.
2. Put the same values in `build/config.yml` before running `wails3 task common:update:build-assets`. Wails v3.1.0 seeds that file with sample metadata even when you pass the flags, so review the regenerated assets.
3. Replace `build/appicon.png`.

## Build installers

Stop a running development container first, because packaging regenerates the same bindings and assets. Run `docker compose build` if you haven't built the image. Installers are written to `bin/`.

| Target | Command | Notes |
| --- | --- | --- |
| Windows x64 | `docker compose run --rm dev wails3 package GOOS=windows ARCH=amd64 FORMAT=nsis INSTALL_SCOPE=user` | Includes the WebView2 bootstrapper. |
| Debian 13 | `docker compose run --rm dev wails3 task linux:create:deb` | Build on the architecture you target. Install with `sudo apt install ./bin/<package>.deb`. |
| macOS | `wails3 task darwin:package:dmg` | Requires a Mac with Xcode Command Line Tools. |

To build an executable without an installer, run `wails3 build`. You can also create the Windows installer natively with `wails3 package`, WebView2, and NSIS. Native Linux builds need a C compiler, pkg-config, and the GTK4 and WebKitGTK 6.0 development headers. [Wails installation and dependencies](https://wails.io/getting-started/installation/)

Users need their platform's system webview, but not the development toolchain. Linux binaries link to system libraries, so test on each distribution and architecture you support.

For a Debian package, set a real maintainer name and email in the generated nfpm configuration, or pass `GIT_COMMITTER_NAME` and `GIT_COMMITTER_EMAIL` with `docker compose run -e`. The sample package uses upstream defaults.

## Sign and test

Sign the Windows app and installer with an Authenticode certificate. Build, sign, and notarize macOS releases on a Mac. Keep certificates, passwords, and signing identities in a keychain or CI secrets, never in the repository. [Wails signing and distribution](https://wails.io/reference/cli/#code-signing--packaging)

Test install, launch, and uninstall on each target OS before publishing.

## Automated builds

GitHub Actions builds an unsigned Windows x64 installer, Debian 13 amd64 package, and universal macOS DMG, plus a [dependency inventory](COMPATIBILITY.md#dependency-checks). Pushing a version tag attaches the installers and SBOM to a draft GitHub release. Mobile and store distribution need their own configuration.

## Template releases

Choose the next version from the largest change since the last published release, following [Semantic Versioning](https://semver.org/).

| Change | Increment | Example after `v1.0.0` |
| --- | --- | --- |
| Compatible fixes, such as `fix:` | Patch | `v1.0.1` |
| Compatible features, such as `feat:` | Minor | `v1.1.0` |
| Breaking changes, marked with `!` or `BREAKING CHANGE` | Major | `v2.0.0` |

1. Update the version in `template.yaml`, the README's installer link and template tag, the template tag in `website/src/content/docs/getting-started.md`, and the compatibility guide. Move the changelog's **Unreleased** entries into a dated section. Commit with a message such as `chore(release): prepare v1.0.1`.
2. Verify the checks on `master`. Create an annotated `vMAJOR.MINOR.PATCH` tag for that commit and push it to `origin`.
3. Wait for **Template checks and installers** to create the draft release. Review its assets, add the changelog section as release notes, and publish it.

The tag versions the template. Each app sets its own installer version.
