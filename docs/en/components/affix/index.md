---
layout: doc
outline: deep
title: Affix
titleTemplate: SeeYouUI - Affix
description: SeeYouUI SeeAffix component
iframeSrc: /pages/seeAffix/index
---

# Affix

Pin an element to the viewport top or bottom. Supports offsetTop / offsetBottom, container bounds, and scroll-view sync. For simple top sticky, see also [Sticky](/en/components/sticky/).

> Cross-platform: H5 listens to the window scroll event. Mini programs and App use page-level onPageScroll. Inside a scroll-view, bind scroll-top, or call check() from the scroll-view @scroll handler.

## Platform support

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Affix top

```vue
<template>
  <see-affix>
    <view>Affixed content</view>
  </see-affix>
</template>
```

## Custom top offset

```vue
<template>
  <see-affix :offset-top="80">
    <view>Sticks 80px from the top</view>
  </see-affix>
</template>
```

## Affix bottom

Pass offset-bottom (including 0) to enable bottom mode:

```vue
<template>
  <see-affix :offset-bottom="0">
    <view>Bottom affixed content</view>
  </see-affix>
</template>
```

## Inside scroll-view

```vue
<template>
  <scroll-view scroll-y @scroll="onScroll">
    <view id="box">
      <see-affix container="#box" :scroll-top="scrollTop">
        <view>Affixed content</view>
      </see-affix>
    </view>
  </scroll-view>
</template>
```


## Scroll measurement

- Unmounting cancels a pending scroll measurement frame. A measurement callback that finishes after unmount does not update state and does not emit `onChange` or `onScroll`.
- If a new scroll position arrives while a measurement is still running, the component keeps the latest position and measures again after the current measurement finishes, so that scroll is not dropped.
- Changing `offsetTop`, `offsetBottom`, or `container` measures again, so the fixed position or container bounds do not stay at the old value. If `scrollTop` is a number at that time, that scroll position is used.
- Setting `isEnabled` to `false` while the element is fixed releases it and emits `onChange(false)` and `onScroll` with `isFixed` set to `false`.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| offsetTop | number | 0 | Top offset (px); mutually exclusive with offsetBottom (bottom wins) |
| offsetBottom | number | — | Bottom offset (px); enabling it (including 0) switches to bottom mode |
| zIndex | number | 99 | z-index |
| isEnabled | boolean | true | Whether affix is enabled |
| container | string | '' | Container selector to clamp within bounds |
| scrollTop | number | — | Controlled scroll position for scroll-view sync (px) |

## Events

| Event | Description |
|------|-------------|
| onScroll | Fires on scroll with { isFixed, scrollTop } |
| onChange | Fires when fixed state changes with isFixed |

## Methods

| Method | Description |
|------|-------------|
| check | Manually re-check (call from scroll-view @scroll), arg scrollTop? |

## Slots

| Name | Description |
|------|-------------|
| default | Affixed content |
