# Generated technical log

All 24 commits available from repository refs and HEAD are covered newest first,
after the uncommitted working-tree snapshot.
The checkout is not shallow. The last entry is the root commit.

Five pre-merge commits are not listed separately. On the merged
`feat/shadcn-vue-components` branch, ba8b1cf74e21de0fabfc68a32c4e5ac390f662a2
and d9eb4e41af856a527c629d3f0522437644b9281a were rebase-merged into `master`
as the two commits below. 65b98d2 is the first version of the v1.3.0 release
preparation, and f9c14721f6abaf62c66f2b622ff949b3718808f7 has the same tree as
e299b359af537394c1fda23375591c019e1ac8f5. 39045c68868e5211828bb93012013836288a16a0 was
rebase-merged as 47e3e6c7a2d6ca4b13db4caffd2d2d44e41727cf.

Git status codes use the format from git diff-tree. A means added, M means modified, and D means deleted.

## Working-tree snapshot: code owners trigger

Runs the code owners update on pushes to `master` because GitHub blocks
`pull_request_target` on public repositories by default. The commit ID is
assigned after this file is written.

- `M` `.github/workflows/codeowners.yml`
- `M` `CHANGELOG.md`
- `M` `docs/generated/technical-log.md`

## 47e3e6c7a2d6ca4b13db4caffd2d2d44e41727cf

Moves the generated documents from `doc/` to `docs/generated/`. Adds an Astro
Starlight site that builds its guides from the repository Markdown, a workflow
that deploys it to GitHub Pages, and optional Umami analytics. Shortens the
README, guides, and contributing instructions. Excludes the
site from the starter app SBOM.

- `A` `.github/workflows/docs.yml`
- `M` `.github/workflows/ci.yml`
- `M` `AGENTS.md`
- `M` `CHANGELOG.md`
- `M` `CONTRIBUTING.md`
- `M` `README.md`
- `M` `docs/ARCHITECTURE.md`
- `M` `docs/BUILD_AND_RELEASE.md`
- `M` `docs/COMPATIBILITY.md`
- `M` `docs/DECISIONS.md`
- `M` `docs/DEVELOPMENT.md`
- `R` `doc/` to `docs/generated/` (4 files)
- `A` `website/`

## e299b359af537394c1fda23375591c019e1ac8f5

Sets the template version to v1.3.0, points the README release link and
initialization tag at v1.3.0, moves the unreleased changelog entries into a
dated 1.3.0 section, and adds the release to the generated release log.

- M CHANGELOG.md
- M README.md
- M doc/releases.md
- M doc/technical-log.md
- M docs/COMPATIBILITY.md
- M template.yaml

## b6a2438dc7267762c2918315f8d7d1d3bf902a3e

Moves CI and the Docker toolchain from Go 1.26.11 to 1.26.12 for standard
library `net/http` fixes reported by govulncheck. Overrides the transitive
lint-tool dependencies cross-spawn and minimatch to patched versions so that
`bun audit` passes. Direct dependency versions are unchanged.

- `M` `.github/workflows/ci.yml`
- `M` `CHANGELOG.md`
- `M` `doc/technical-log.md`
- `M` `doc/technology-stack.md`
- `M` `docker/Dockerfile`
- `M` `docs/COMPATIBILITY.md`
- `M` `frontend/bun.lock`
- `M` `frontend/package.json`

## b35babb253ddd10950e196746ee0231decebb8ed

Adds the shadcn-vue Field, Item, and Separator components with the 2.9.0 CLI
and uses them in place of hand-styled form fields, list rows, preview panels,
and dividers in the starter views. Refreshes the README screenshots from the
Linux development desktop. Dependency versions and the stylesheet are
unchanged.

- `M` `CHANGELOG.md`
- `M` `README.md`
- `M` `doc/technical-log.md`
- `M` `docs/screenshots/checklist.jpg`
- `A` `docs/screenshots/components.jpg`
- `A` `docs/screenshots/starter.jpg`
- `A` `frontend/src/components/ui/field/` (11 files)
- `A` `frontend/src/components/ui/item/` (11 files)
- `A` `frontend/src/components/ui/separator/` (2 files)
- `M` `frontend/src/views/ChecklistView.vue`
- `M` `frontend/src/views/ComponentsView.vue`
- `M` `frontend/src/views/HomeView.vue`

## 43ceda447ac9abe1b945fcd2e3c39e09272a5444

Prepares v1.2.1 on `origin/master`. The tree is identical to
f9afeefd1160e8183c0024908ae08c4561776abf, which carries the `v1.2.1` tag. Both
commits have the same parent.

- `A` `AGENTS.md`
- `M` `CHANGELOG.md`
- `M` `README.md`
- `A` `doc/architecture.md`
- `A` `doc/releases.md`
- `A` `doc/technical-log.md`
- `A` `doc/technology-stack.md`
- `M` `docs/COMPATIBILITY.md`
- `M` `template.yaml`

## f9afeefd1160e8183c0024908ae08c4561776abf

Adds the shared engineering instructions reference and generated repository
documentation, and updates the template and release metadata to v1.2.1. Tagged
`v1.2.1`.

- `A` `AGENTS.md`
- `M` `CHANGELOG.md`
- `M` `README.md`
- `A` `doc/architecture.md`
- `A` `doc/releases.md`
- `A` `doc/technical-log.md`
- `A` `doc/technology-stack.md`
- `M` `docs/COMPATIBILITY.md`
- `M` `template.yaml`

## 05cd7e4889f51a12ff310c5dcb751c5266cbe1ce

Finalizes the v1.2.0 changelog and updates the README and release documentation to match the tag and dependency checks.

- `M` `CHANGELOG.md`
- `M` `README.md`
- `M` `docs/BUILD_AND_RELEASE.md`
- `M` `docs/COMPATIBILITY.md`

## 44eba195726951e6a3f8cb7c290f54e7826ad46a

Pins a Syft version with Bun lockfile support and uses a vendored shadcn-vue stylesheet so the component CLI can be removed from frontend dependencies.

- `M` `.github/renovate.json`
- `M` `.github/workflows/ci.yml`
- `M` `docs/COMPATIBILITY.md`
- `M` `docs/DEVELOPMENT.md`
- `M` `frontend/bun.lock`
- `M` `frontend/package.json`
- `M` `frontend/src/style.css`
- `A` `frontend/src/vendor/shadcn-vue.css`

## 0db4655a9a92c1cf78f6dd7b1ad223802122ba14

Adds Renovate, dependency and license checks, an SBOM, commit linting, and a workflow that proposes CODEOWNERS updates.

- `A` `.github/CODEOWNERS`
- `A` `.github/renovate.json`
- `M` `.github/workflows/ci.yml`
- `A` `.github/workflows/codeowners.yml`
- `M` `CONTRIBUTING.md`
- `M` `README.md`
- `M` `docs/BUILD_AND_RELEASE.md`
- `A` `docs/COMPATIBILITY.md`

## 1b0d57dbf36def8a67f807e7970c42516c0ff106

Restores the v1.2.0 template version and changelog entry by reverting the attempted v1.1.1 change.

- `M` `CHANGELOG.md`
- `M` `template.yaml`

## 294bfc333fff837336e6d4692f8c9a4b162473be

Changes the template metadata and changelog from v1.2.0 to v1.1.1.

- `M` `CHANGELOG.md`
- `M` `template.yaml`

## b2fb7386de4155b075908e29d74e92c2803c6962

Explains the greeting bridge, Vue state, UI wrappers, and build workflow in source and documentation, and updates template metadata to v1.2.0.

- `M` `.github/workflows/ci.yml`
- `M` `CHANGELOG.md`
- `M` `README.md`
- `M` `Taskfile.tmpl.yml`
- `M` `compose.yml`
- `M` `docker/Dockerfile`
- `M` `docs/ARCHITECTURE.md`
- `M` `frontend/src/App.vue`
- `M` `frontend/src/components/ui/button/Button.vue`
- `M` `frontend/src/components/ui/dialog/DialogContent.vue`
- `M` `frontend/src/components/ui/select/SelectContent.vue`
- `M` `frontend/src/composables/useGreeting.ts`
- `M` `frontend/src/services/greet.ts.tmpl`
- `M` `frontend/src/style.css`
- `M` `frontend/src/views/ChecklistView.vue`
- `M` `frontend/src/views/ComponentsView.vue`
- `M` `frontend/src/views/HomeView.vue`
- `M` `greetservice.go`
- `M` `main.go.tmpl`
- `M` `template.yaml`

## d7f04e5f84cbd9b077764967c92d373fac4687e9

Sets the template version to v1.1.0 and records the Bun migration, installer drafts, and README changes in the changelog.

- `M` `CHANGELOG.md`
- `M` `template.yaml`

## f824eecbfdf5284ee7d55903fc3d7c3ba0cb85de

Reworks the README around installation and the app walkthrough, expands the development guide, and adds a Windows checklist screenshot.

- `M` `README.md`
- `M` `docs/DEVELOPMENT.md`
- `A` `docs/screenshots/checklist.jpg`

## a3741f58ccd36a4ae7cec5efc98b48177279c052

Replaces pnpm with Bun across the template, Docker, and CI, and automates attaching platform installers to draft releases.

- `M` `.github/workflows/ci.yml`
- `M` `.gitignore`
- `M` `Taskfile.tmpl.yml`
- `M` `compose.yml`
- `M` `docker/Dockerfile`
- `M` `docs/BUILD_AND_RELEASE.md`
- `M` `docs/DECISIONS.md`
- `M` `docs/TROUBLESHOOTING.md`
- `M` `frontend/.prettierignore`
- `A` `frontend/bun.lock`
- `A` `frontend/bunfig.toml`
- `M` `frontend/package.json`
- `D` `frontend/pnpm-lock.yaml`
- `D` `frontend/pnpm-workspace.yaml`
- `M` `gitignore.tmpl`

## efa3c2d716adc5468d36c74b09d31bac32785d7e

Adds credit for Codex and OpenCode to the README.

- `M` `README.md`

## c55a5d10a675df48909bce9a29553fa1a2f5d030

Prepares the public v1.0.0 release with version metadata, release instructions, and repository policy updates, and removes the original project brief.

- `D` `AI_PROJECT_BRIEF.md`
- `M` `CHANGELOG.md`
- `M` `CODE_OF_CONDUCT.md`
- `M` `CONTRIBUTING.md`
- `M` `LICENSE`
- `M` `README.md`
- `M` `SECURITY.md`
- `M` `docs/BUILD_AND_RELEASE.md`
- `M` `template.yaml`

## e7f5199d55fef9451c2b3275745dbdd516e12b3e

Switches CI template preparation to PowerShell ZIP extraction and uses native application paths for checks and packaging on Windows.

- `M` `.github/workflows/ci.yml`

## 694fa892f220e9263a962082addb05991b928768

Introduces the Wails starter, Go greeting service, Vue component showcase, tests, Docker desktop, and CI workflows.

- `A` `.dockerignore`
- `A` `.editorconfig`
- `A` `.gitattributes`
- `A` `.github/ISSUE_TEMPLATE/bug_report.yml`
- `A` `.github/ISSUE_TEMPLATE/feature_request.yml`
- `A` `.github/workflows/ci.yml`
- `A` `.gitignore`
- `A` `AI_PROJECT_BRIEF.md`
- `A` `CHANGELOG.md`
- `A` `CODE_OF_CONDUCT.md`
- `A` `CONTRIBUTING.md`
- `A` `LICENSE`
- `A` `README.md`
- `A` `SECURITY.md`
- `A` `Taskfile.tmpl.yml`
- `A` `compose.yml`
- `A` `docker/Dockerfile`
- `A` `docker/dev.sh`
- `A` `docs/ARCHITECTURE.md`
- `A` `docs/BUILD_AND_RELEASE.md`
- `A` `docs/DECISIONS.md`
- `A` `docs/DEVELOPMENT.md`
- `A` `docs/TROUBLESHOOTING.md`
- `A` `frontend/.prettierignore`
- `A` `frontend/.prettierrc.json`
- `A` `frontend/components.json`
- `A` `frontend/eslint.config.js`
- `A` `frontend/index.html`
- `A` `frontend/package.json`
- `A` `frontend/pnpm-lock.yaml`
- `A` `frontend/pnpm-workspace.yaml`
- `A` `frontend/src/App.vue`
- `A` `frontend/src/components/ui/alert/Alert.vue`
- `A` `frontend/src/components/ui/alert/AlertAction.vue`
- `A` `frontend/src/components/ui/alert/AlertDescription.vue`
- `A` `frontend/src/components/ui/alert/AlertTitle.vue`
- `A` `frontend/src/components/ui/alert/index.ts`
- `A` `frontend/src/components/ui/badge/Badge.vue`
- `A` `frontend/src/components/ui/badge/index.ts`
- `A` `frontend/src/components/ui/button/Button.vue`
- `A` `frontend/src/components/ui/button/index.ts`
- `A` `frontend/src/components/ui/card/Card.vue`
- `A` `frontend/src/components/ui/card/CardAction.vue`
- `A` `frontend/src/components/ui/card/CardContent.vue`
- `A` `frontend/src/components/ui/card/CardDescription.vue`
- `A` `frontend/src/components/ui/card/CardFooter.vue`
- `A` `frontend/src/components/ui/card/CardHeader.vue`
- `A` `frontend/src/components/ui/card/CardTitle.vue`
- `A` `frontend/src/components/ui/card/index.ts`
- `A` `frontend/src/components/ui/checkbox/Checkbox.vue`
- `A` `frontend/src/components/ui/checkbox/index.ts`
- `A` `frontend/src/components/ui/dialog/Dialog.vue`
- `A` `frontend/src/components/ui/dialog/DialogClose.vue`
- `A` `frontend/src/components/ui/dialog/DialogContent.vue`
- `A` `frontend/src/components/ui/dialog/DialogDescription.vue`
- `A` `frontend/src/components/ui/dialog/DialogFooter.vue`
- `A` `frontend/src/components/ui/dialog/DialogHeader.vue`
- `A` `frontend/src/components/ui/dialog/DialogOverlay.vue`
- `A` `frontend/src/components/ui/dialog/DialogScrollContent.vue`
- `A` `frontend/src/components/ui/dialog/DialogTitle.vue`
- `A` `frontend/src/components/ui/dialog/DialogTrigger.vue`
- `A` `frontend/src/components/ui/dialog/index.ts`
- `A` `frontend/src/components/ui/input/Input.vue`
- `A` `frontend/src/components/ui/input/index.ts`
- `A` `frontend/src/components/ui/label/Label.vue`
- `A` `frontend/src/components/ui/label/index.ts`
- `A` `frontend/src/components/ui/progress/Progress.vue`
- `A` `frontend/src/components/ui/progress/index.ts`
- `A` `frontend/src/components/ui/select/Select.vue`
- `A` `frontend/src/components/ui/select/SelectContent.vue`
- `A` `frontend/src/components/ui/select/SelectGroup.vue`
- `A` `frontend/src/components/ui/select/SelectItem.vue`
- `A` `frontend/src/components/ui/select/SelectItemText.vue`
- `A` `frontend/src/components/ui/select/SelectLabel.vue`
- `A` `frontend/src/components/ui/select/SelectScrollDownButton.vue`
- `A` `frontend/src/components/ui/select/SelectScrollUpButton.vue`
- `A` `frontend/src/components/ui/select/SelectSeparator.vue`
- `A` `frontend/src/components/ui/select/SelectTrigger.vue`
- `A` `frontend/src/components/ui/select/SelectValue.vue`
- `A` `frontend/src/components/ui/select/index.ts`
- `A` `frontend/src/components/ui/switch/Switch.vue`
- `A` `frontend/src/components/ui/switch/index.ts`
- `A` `frontend/src/components/ui/tabs/Tabs.vue`
- `A` `frontend/src/components/ui/tabs/TabsContent.vue`
- `A` `frontend/src/components/ui/tabs/TabsList.vue`
- `A` `frontend/src/components/ui/tabs/TabsTrigger.vue`
- `A` `frontend/src/components/ui/tabs/index.ts`
- `A` `frontend/src/components/ui/tooltip/Tooltip.vue`
- `A` `frontend/src/components/ui/tooltip/TooltipContent.vue`
- `A` `frontend/src/components/ui/tooltip/TooltipProvider.vue`
- `A` `frontend/src/components/ui/tooltip/TooltipTrigger.vue`
- `A` `frontend/src/components/ui/tooltip/index.ts`
- `A` `frontend/src/composables/useGreeting.test.ts`
- `A` `frontend/src/composables/useGreeting.ts`
- `A` `frontend/src/lib/utils.ts`
- `A` `frontend/src/main.ts`
- `A` `frontend/src/services/greet.ts.tmpl`
- `A` `frontend/src/style.css`
- `A` `frontend/src/views/ChecklistView.vue`
- `A` `frontend/src/views/ComponentsView.vue`
- `A` `frontend/src/views/HomeView.vue`
- `A` `frontend/tsconfig.app.json`
- `A` `frontend/tsconfig.json`
- `A` `frontend/tsconfig.node.json`
- `A` `frontend/vite.config.ts`
- `A` `gitignore.tmpl`
- `A` `go.mod.tmpl`
- `A` `go.sum.tmpl`
- `A` `greetservice.go`
- `A` `greetservice_test.go`
- `A` `main.go.tmpl`
- `A` `template.yaml`
