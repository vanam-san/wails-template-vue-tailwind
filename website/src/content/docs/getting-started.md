---
title: Getting started
description: Install the sample app or create your own app from the template.
---

Try the sample app first, or go straight to [creating your own](#create-your-own-app).

## Install the sample app

Open the [latest release](https://github.com/vanam-san/wails-template-vue-tailwind/releases/latest) and expand **Assets**. The sample app runs without a developer toolchain.

| Platform | Install |
| --- | --- |
| Windows x64 | Run `WailsVueStarter-amd64-installer.exe` and follow the setup wizard. The installer includes a WebView2 bootstrapper. |
| Debian 13 amd64 | From the download folder, run `sudo apt install ./wailsvuestarter.deb`. |
| macOS (Apple silicon or Intel) | Open `wailsvuestarter.dmg` and drag the app into **Applications**. |

## Try the app

1. On **Starter**, enter a name and select **Greet from Go**. The reply appears in the **Go response** panel.
2. On **Components**, change the notification schedule, then select **Review preferences** and **Confirm**.
3. On **Checklist**, check off a task to update the progress bar. Use the theme button in the header to switch between light and dark mode.

## Create your own app

Install these tools first:

- Go 1.26 or newer, with its executable directory on your PATH
- Bun 1.4.5
- Node.js 24 or 26
- The [Wails platform dependencies](https://v3.wails.io/getting-started/installation/)

Then install the Wails CLI, check your setup, and generate the app:

```sh
go install github.com/wailsapp/wails/v3/cmd/wails3@v3.1.0
wails3 doctor
wails3 init -n WailsVueStarter -t https://github.com/vanam-san/wails-template-vue-tailwind@v1.3.0 -mod example.org/wails/starter -productname "Wails Vue Starter"
cd WailsVueStarter
wails3 dev
```

Replace `example.org/wails/starter` with your own Go module path. Run `wails3 build` from the generated app to create the executable in `bin/`.

To use Docker instead of installing the toolchain, follow the [Docker setup](/wails-template-vue-tailwind/guides/development/#run-with-docker).

## Remove the template's website

Wails copies every file in the template repository, including this site in versions that contain it. Your app doesn't use `website/` or `.github/workflows/docs.yml`, so you can delete both.

## Next steps

- [Call Go from Vue](/wails-template-vue-tailwind/features/go-bridge/)
- [Run the checks and extend the app](/wails-template-vue-tailwind/guides/development/#checks)
- [Build installers](/wails-template-vue-tailwind/features/installers/)
- [Fix setup problems](/wails-template-vue-tailwind/guides/troubleshooting/)
