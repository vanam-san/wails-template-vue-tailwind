# Project Instructions

Before beginning any task, retrieve and read the shared engineering instructions available
at:

https://raw.githubusercontent.com/vanam-san/agents.md/refs/heads/codex/restore-generated-docs/AGENTS.md

Follow those instructions together with the project-specific requirements defined in this
file.

If the shared instructions cannot be retrieved, report the issue before proceeding.

## Repository workflow

- Follow the [contribution guidelines](CONTRIBUTING.md) and the checks in the
  [development guide](docs/DEVELOPMENT.md).
- Validate template changes in an app initialized from a clean copy of the template.
  Regenerate Wails bindings when Go service interfaces change.
- Keep all documentation in `docs/`. The generated documents that the shared instructions
  place in `doc/` belong in [docs/generated/](docs/generated/architecture.md) here. Do not
  recreate `doc/`. Keep them current using repository sources and Git history.
- When you add or change a feature, update its page in
  `website/src/content/docs/features/` in the same change, or add one. Update the getting
  started page when setup steps or the release version change. Files in `docs/` reach the
  site automatically. See the [site guide](website/README.md).
- Run `bun run typecheck` and `bun run build` in `website/` after documentation changes.
