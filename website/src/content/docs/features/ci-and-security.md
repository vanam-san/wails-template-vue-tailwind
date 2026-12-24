---
title: Checks and security
description: See what the included GitHub Actions workflow tests, builds, and scans.
sidebar:
  order: 6
---

Generated apps include a GitHub Actions workflow that runs on pushes, on pull requests, and every Monday.

| Check | Where it runs |
| --- | --- |
| Frontend formatting, types, lint, tests, and build | Windows, macOS, Linux |
| Go tests, `go vet`, and native build | Windows, macOS, Linux |
| `govulncheck` for known Go vulnerabilities | Windows, macOS, Linux |
| `bun audit` for frontend advisories | Linux |
| CycloneDX SBOM and license inventory | Linux |

It also builds the [installers](/wails-template-vue-tailwind/features/installers/). Scheduled runs skip the Windows and Debian ones.

A weekly Renovate configuration is included too. To use it, install the Renovate GitHub App. The [compatibility guide](/wails-template-vue-tailwind/guides/compatibility/) lists tested versions and what the SBOM covers.
