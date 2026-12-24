---
title: UI components
description: Use and edit the shadcn-vue components included in the app.
sidebar:
  order: 2
---

The components are source files in `frontend/src/components/ui/`, so you can edit them directly. They wrap Reka UI primitives, which handle focus and keyboard behavior.

| Purpose | Included components |
| --- | --- |
| Forms | Button, Checkbox, Field, Input, Label, Select, Switch |
| Layout | Card, Item, Separator, Tabs |
| Feedback | Alert, Badge, Dialog, Progress, Tooltip |

The **Components** tab combines form controls with a live preview and a confirmation dialog.

![Components tab with notification preferences and a live preview](../../../assets/screenshots/components.jpg)

The **Checklist** tab updates its progress bar and badges from one list of tasks.

![Checklist tab with two of four tasks complete](../../../assets/screenshots/checklist.jpg)

To add another component, follow the [development guide](/wails-template-vue-tailwind/guides/development/#extend-the-app).
