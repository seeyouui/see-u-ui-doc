---
layout: doc
title: Drag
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

### Save the snapped position

Initialize `offset` with `ref({ x: 24, y: 120 })`. The binding tracks the drag. On release the component updates `offset` with the snapped coordinates, then calls `save` with the same `{ x, y }` in pixels.

```html:line-numbers {}
<see-drag v-model:offset="offset" :is-attract="true" @on-drag-end="save">
  <view class="box">Drag me</view>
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
| is-attract | Snap to a horizontal edge. When `true`, the side is chosen from the element center after a drag ends: if the center is in the left half of the screen, the element moves to `boundary.left`; otherwise it moves to `boundary.right` from the right edge. Snapping does not depend on `direction`, so a drag with `direction` set to `y` still snaps left or right on release. When `direction` is `lock` or the component is disabled, dragging is not possible, so snapping does not run | boolean | false |
| boundary | Screen-edge padding | DragBoundary | `{ top: 0, left: 0, right: 0, bottom: 0 }` |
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

Uses `role=button` with `aria-disabled`.

## Keyboard

The root `role="button"` has `tabindex` `0` when enabled and `-1` when disabled, so a disabled drag container is not in the tab order. On H5, Enter or Space emits `on-click` and clears the post-drag click lock. If the touch moves more than 3 px from its start on either axis, the trailing tap is ignored once. Exactly 3 px still allows a click.
