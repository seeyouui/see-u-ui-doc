---
layout: doc
outline: deep
title: Drag
titleTemplate: SeeYouUI - Drag
description: SeeYouUI seeDrag Drag
iframeSrc: /pages/seeDrag/index
---

# Drag

General-purpose drag container with axis lock, boundary insets, attract-to-edge, and controlled offset.

## Platform

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     -      |  OK  |   OK   |

## Examples

### Basic

```html:line-numbers {}
<see-drag>
  <view class="box">Drag</view>
</see-drag>
```

### X-axis + attract

```html:line-numbers {}
<see-drag direction="x" :is-attract="true">
  <view class="box">X</view>
</see-drag>
```

### Boundary

```html:line-numbers {}
<see-drag :boundary="{ top: 80, left: 16, right: 16, bottom: 80 }">
  <view class="box">Bound</view>
</see-drag>
```


::: tip Text prop defaults
SeeYouUI ships Chinese literal defaults for many text props (see source @default). English docs mark those defaults as (zh-CN) and give an EN gloss in the description — pass the prop explicitly to localize.
:::

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| direction | Drag axis | x / y / both / lock | both |
| is-attract | Snap to horizontal edge | boolean | false |
| boundary | Screen-edge padding | DragBoundary | {0,0,0,0} |
| offset | Controlled offset (v-model:offset) | DragOffset | - |
| left | Initial left | number | 24 |
| top | Initial top | number | 120 |
| width | Width for clamping | number | 48 |
| height | Height for clamping | number | 48 |
| z-index | z-index | number | 90 |
| is-disabled | Disabled | boolean | false |
| aria-label | A11y label (EN gloss: Draggable area) | string | `(zh-CN)` |

### Events

| Event | Description | Payload |
|-------|-------------|---------|
| update:offset | Offset sync | DragOffset |
| on-drag-start | Drag start | DragOffset |
| on-drag | Dragging | DragOffset |
| on-drag-end | Drag end (after attract) | DragOffset |
| on-click | Click without drag | - |

### Slots

| Name | Description |
|------|-------------|
| default | Draggable content |

## Accessibility

Uses `role=button` with `aria-disabled`; click is suppressed after a drag move.
