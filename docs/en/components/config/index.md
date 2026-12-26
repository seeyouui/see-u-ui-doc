---
layout: doc
outline: deep
title: Config
titleTemplate: SeeYouUI - Config
description: Apply themes, custom colors and a global skeleton to Mini Program pages with see-config.
iframeSrc: /pages/seeSkeleton/index
---

# Config

In Mini Programs, wrap each page that needs theme switching or a global skeleton in a single `<see-config>`. Put the page content in its default slot.

## Basic Usage

This example uses the [uni_modules setup](/en/config). The switch changes the light or dark mode through `useTheme`. On Mini Programs, `<see-config>` updates the root view’s theme and applies the CSS variables supplied by `useThemeColor`. See [Custom Theme](/en/theme).

```vue
<template>
  <see-config>
    <template #skeleton>
      <see-skeleton :rows="4" />
    </template>
    <text>Dark mode</text>
    <switch :checked="isSwitchChecked" @change="changeSwitch" />
  </see-config>
</template>

<script setup>
import { useTheme } from '@/uni_modules/see-u-ui'

const { isSwitchChecked, changeSwitch } = useTheme()
</script>
```

## Global Skeleton

Once the Mini Program page is visible, call `show()` from `useSkeletonGlobal()` to display a full-screen mask. The `#skeleton` slot above fills it with four placeholder rows. Omit the slot to use the default full-screen shimmer.

Call the matching `hide()` in a `finally` block when loading finishes. If several requests share the skeleton, the mask closes when the count reaches zero. On H5 and App, `<see-config>` renders only the default slot. See [Global Skeleton](/en/components/skeleton-global/index) for platform details.

## API

### Props

This component has no custom props.

### Slots

| Slot | Platform | Purpose |
| --- | --- | --- |
| `default` | All | Page content, which stays mounted while the mask is visible |
| `skeleton` | Mini Programs only | Replaces the default content inside the full-screen mask |
