---
title: Themes
description: Change the light and dark palettes and see how the theme is saved.
sidebar:
  order: 3
---

The app follows the system's light or dark preference until the user selects the theme button. After that, it saves the choice in the webview's local storage under `wails-starter-theme`.

## Change the colors

Edit the CSS variables in `frontend/src/style.css`. The `:root` block holds the light palette and `.dark` holds the dark one:

```css
:root {
  --primary: #13614d;
}

.dark {
  --primary: #90dbc1;
}
```

Tailwind CSS v4 maps these variables to utilities such as `bg-primary` and `text-foreground`. There is no separate Tailwind configuration file.

The app uses system fonts, so it doesn't request fonts over the network.
