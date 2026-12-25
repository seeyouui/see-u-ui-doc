---
layout: doc
outline: deep
title: PullRefresh
titleTemplate: SeeYouUI - PullRefresh
description: SeeYouUI SeePullRefresh component
iframeSrc: /pages/seePullRefresh/index
---

# PullRefresh

> Pull-to-refresh container with custom texts/slots, damping, success state, `v-model:refreshing` / `finish()`. Pass `scroll-top` when used inside a scroll-view.

## Platform

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## Examples

### Basic

```html:line-numbers {}
<see-pull-refresh v-model:refreshing="refreshing" @on-refresh="onRefresh">
  <view v-for="item in list" :key="item">{{ item }}</view>
</see-pull-refresh>
```

### Custom Texts & Success State

```html:line-numbers {}
<see-pull-refresh
  v-model:refreshing="refreshing"
  pulling-text="Pull harder"
  loosing-text="Release to refresh"
  loading-text="Refreshing"
  success-text="Refreshed"
  @on-refresh="onRefresh"
/>
```

### Inside scroll-view

Pass the current scroll position via `scroll-top` so pull-to-refresh only triggers at the top:

```html:line-numbers {}
<scroll-view scroll-y style="height: 100vh" @scroll="onScroll">
  <see-pull-refresh
    v-model:refreshing="refreshing"
    :scroll-top="scrollTop"
    @on-refresh="onRefresh"
  >
    <!-- content -->
  </see-pull-refresh>
</scroll-view>
```


::: tip Text prop defaults
SeeYouUI ships Chinese literal defaults for many text props (see source @default). English docs mark those defaults as (zh-CN) and give an EN gloss in the description — pass the prop explicitly to localize.
:::

## API

### Props

| Prop | Description | Type | Default |
|------|------|------|--------|
| refreshing | Refreshing state (`v-model:refreshing`) | `boolean` | `false` |
| is-disabled | Disable pull | `boolean` | `false` |
| pulling-text | Pulling hint. Empty falls back to the fixed Chinese string `下拉即可刷新` | `string` | `''` |
| loosing-text | Release hint. Empty falls back to the fixed Chinese string `释放即可刷新` | `string` | `''` |
| loading-text | Loading hint. Empty falls back to the fixed Chinese string `加载中...` | `string` | `''` |
| success-text | Success hint (empty skips success state) | `string` | `''` |
| success-duration | Success duration (ms) | `number` | `500` |
| pull-distance | Trigger distance (px) | `number` | `50` |
| head-height | Head height (px) | `number` | `50` |
| damping | Damping. The value actually used is clamped between 0.05 and 1 | `number` | `0.5` |
| scroll-top | External scroll top (px); >0 blocks pull | `number` | - |

### Events

| Event | Description | Args |
|------|------|--------|
| on-refresh | Fired when refresh starts | - |
| on-change | Status change | `{ status, distance }` |
| on-update:refreshing | Sync refreshing | `(value: boolean)` |

### Methods

| Method | Description | Args |
|------|------|--------|
| finish | End refresh. If `success-text` is set, the success state can be shown first | `showSuccess?: boolean` |

### Slots

| Slot | Description | Scoped Props |
|------|-------------|--------------|
| default | Scrollable content area | `-` |
| pulling | Custom pulling state header | `{ distance: number }` |
| loosing | Custom release-to-refresh header | `{ distance: number }` |
| loading | Custom loading state header | `-` |
| success | Custom success state header | `-` |
