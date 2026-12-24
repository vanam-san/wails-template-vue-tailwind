---
title: Installers
description: Build Windows, Debian, and macOS installers for your app.
sidebar:
  order: 5
---

| Target | Installer | Build on |
| --- | --- | --- |
| Windows x64 | NSIS setup wizard | Any computer with Docker |
| Debian 13 | `.deb` package | Docker on the architecture you target |
| macOS | `.dmg` disk image | A Mac |

Each installer contains the frontend, so users don't need Go, Bun, or Node.js.

GitHub Actions builds all three. Pushing a version tag attaches them to a draft release. These builds are unsigned, so sign them before public distribution.

The [build and release guide](/wails-template-vue-tailwind/guides/build-and-release/) has the commands, app metadata, and signing steps.
