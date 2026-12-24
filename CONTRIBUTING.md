# Contributing

## Make a change

1. Create a branch from `master` and set up a toolchain with the [development guide](docs/DEVELOPMENT.md).
2. Format Go with `gofmt` and frontend files with Prettier. Keep service validation in Go, and call generated bindings through the frontend wrapper. Commit the lockfile with dependency changes.
3. When you add or change a feature, update its page on the documentation site in the same pull request. The [site guide](website/README.md) shows where each page lives.
4. Use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) with a short imperative subject, such as `feat(ui): add a theme preference`. Mark breaking changes with `!` or a `BREAKING CHANGE` footer. Commitlint checks pull request commits.

## Test the template

Generate an app from a clean copy of the source by following [local template development](docs/DEVELOPMENT.md#develop-the-template), then run the [checks](docs/DEVELOPMENT.md#checks) in it. In the Wails window, submit a name and a blank value and toggle the theme. Confirm that the production app runs. For packaging changes, test the relevant [installer](docs/BUILD_AND_RELEASE.md#build-installers).

## Open a pull request

Describe the change and why it is needed. List the commands, platforms, and manual checks you ran, and include a screenshot for visible changes. Report vulnerabilities [privately](SECURITY.md).

## Maintain code owners

After a merge into `master`, the **Update code owners** workflow opens or updates a pull request that lists merged authors with write access in [CODEOWNERS](.github/CODEOWNERS). The repository owner remains responsible for `.github/`. Run the workflow manually from `master` after collaborator access changes.

The workflow needs **Allow GitHub Actions to create and approve pull requests** in the repository's [Actions settings](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-github-actions-settings-for-a-repository#preventing-github-actions-from-creating-or-approving-pull-requests). A maintainer with write access can approve CI runs on its pull request from the merge box.
