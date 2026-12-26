---
layout: doc
outline: deep
title: BackTop Back to Top
titleTemplate: SeeYouUI - BackTop Back to Top
description: SeeYouUI component library seeBackTop back to top component
iframeSrc: /pages/seeBackTop/index
---

# BackTop Back to Top

A floating "back to top" button for long pages. Automatically shows when scroll exceeds threshold, smoothly scrolls to top on click.

> Cross-platform: On H5, listens to `window` scroll events; on mini-program / App, uses the `onPageScroll` page-level lifecycle from `@dcloudio/uni-app`. H5 uses `requestAnimationFrame` throttling to avoid high-frequency updates.

Use `<see-backtop />` in templates. The named export in the source and packages that include this component is `SeeBackTop`, with a capital `T`. For Vite auto-imports, see [resolver configuration](/en/config).

## Basic Usage

```vue
<template>
  <see-backtop />
</template>
```

## Custom Position

```vue
<template>
  <see-backtop :right="50" :bottom="100" />
</template>
```

## Custom Icon

```vue
<template>
  <see-backtop>
    <view class="custom-btn">
      <text>TOP</text>
    </view>
  </see-backtop>
</template>
```

## Props

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| visibilityHeight | number | `200` | Show threshold (px), button shows when scroll exceeds this value |
| right | number | `20` | Distance from right edge (px) |
| bottom | number | `80` | Distance from bottom edge (px) |
| zIndex | number | `999` | z-index |
| duration | number | `300` | Scroll animation duration (ms) |
| target | string | `''` | Target scroll container selector (reserved field, current implementation tracks page/window scroll) |
| isCustom | boolean | `false` | Whether to use custom slot |
| ariaLabel / aria-label | string | `'回到顶部'` | Accessible label |

## Events

| Event | Parameters | Description |
|-------|-----------|-------------|
| onClick | - | Click event |

## Slots

| Slot Name | Description |
|-----------|-------------|
| default | Custom button content |

## Accessibility

The button has `role=button` and `aria-label`. It is focusable while visible (`tabindex=0`, or `-1` while hidden), and on H5 pressing Enter or Space while focused works like a click. When `visibilityHeight` changes, visibility is re-evaluated from the latest scroll position (see-u-ui #236). A non-finite scroll position is treated as 0, and a non-finite `visibilityHeight` is treated as 200. Scroll callbacks after unmount do not update visibility.
