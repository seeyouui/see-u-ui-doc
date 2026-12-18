---
layout: doc
outline: deep
title: Drawer
titleTemplate: SeeYouUI - Drawer
description: SeeYouUI SeeDrawer side panel component
iframeSrc: /pages/seeDrawer/index
---

# Drawer

Side drawer panel that slides in from the left or right. Supports title bar, close button, footer slot, and custom width. Built on [Popup](/en/components/popup/).

## Platform compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Basic usage

```vue
<template>
  <see-button title="Open drawer" @click="show = true" />
  <see-drawer v-model:show="show" title="Menu">
    <view style="padding: 24rpx;">Drawer content</view>
  </see-drawer>
</template>
```

## Open from the right

```vue
<template>
  <see-drawer v-model:show="show" placement="right" size="60%" title="Details">
    <view style="padding: 24rpx;">Right drawer</view>
  </see-drawer>
</template>
```

## Custom width

`size` accepts a percent string or a number (px):

```vue
<template>
  <see-drawer v-model:show="show" :size="480" title="Filter">
    <view style="padding: 24rpx;">Width 480px</view>
  </see-drawer>
</template>
```

## Footer actions

```vue
<template>
  <see-drawer v-model:show="show" title="Filter">
    <view style="padding: 24rpx;">Filter content</view>
    <template #footer>
      <see-button title="Reset" size="small" />
      <see-button title="Confirm" type="primary" size="small" />
    </template>
  </see-drawer>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| show | boolean | false | Visibility (v-model:show) |
| placement | `'left' \| 'right'` | `'left'` | Open direction |
| size | string \| number | `'70%'` | Drawer width; numbers are px |
| title | string | `''` | Title text |
| isShowHeader | boolean | false | Force show header |
| isShowCloseBtn | boolean | true | Show close button |
| isOverlay | boolean | true | Show overlay |
| isCloseOnClickOverlay | boolean | true | Close on overlay click |
| isLockScroll | boolean | true | Lock background scroll |
| isSafeArea | boolean | true | Adapt bottom safe area |
| zIndex | number | 1000 | z-index |
| duration | number | 300 | Animation duration (ms) |
| beforeClose | `() => boolean \| Promise<boolean>` \| null | null | Hook before close; return false to prevent |
| ariaLabel | string | `''` | Dialog aria-label. Empty falls back to title, then the fixed Chinese string `抽屉` when title is also empty |

## Events

| Event | Description |
|-------|-------------|
| update:show | v-model:show update |
| onOpen | Fired when opening |
| onOpened | Fired after open animation |
| onClose | Fired when closing |
| onClosed | Fired after close animation |
| onClickOverlay | Overlay clicked |
| onClickClose | Close button clicked |

## Methods

| Method | Description |
|--------|-------------|
| open | Open the drawer |
| close | Close the drawer |

## Slots

| Name | Description |
|------|-------------|
| default | Drawer body |
| header | Custom header |
| footer | Footer actions |
| close | Custom close button |
