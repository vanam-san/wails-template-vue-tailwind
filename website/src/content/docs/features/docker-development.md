---
title: Docker development
description: Run the desktop app in a Linux container and use it from your browser.
sidebar:
  order: 4
---

The development image contains Go, Bun, Node.js, the Wails CLI, and the Linux webview libraries. Your computer only needs Docker with Compose and a browser.

From a generated app, run:

```sh
docker compose up --build
```

Then open the [desktop viewer](http://127.0.0.1:6080/vnc.html?autoconnect=1&resize=scale). The app window updates as you edit files on your computer.

The viewer is available only from your computer. Set `DESKTOP_PORT` to use a port other than 6080. Dependencies and build caches stay in Docker volumes.

:::caution
The development container turns off WebKit's sandbox because Docker's default profile blocks it. Load only your own trusted app there.
:::

You can also [generate the app with Docker](/wails-template-vue-tailwind/guides/development/#run-with-docker), without installing Go or Wails.
