---
layout: doc
title: Fab
description: SeeYouUI SeeFab floating action button
iframeSrc: /pages/seeFab/index
---

# Fab

> Page-level floating action button. Supports edge positions, theme colors, size/shape, icon + text, and a custom slot.

## Platform compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Examples

### Basic

```html:line-numbers {}
<see-fab icon="+" @on-click="onAdd" />
```

### With text

```html:line-numbers {}
<see-fab icon="✎" text="Feedback" type="success" />
```

### Position

```html:line-numbers {}
<see-fab position="left-bottom" icon="☎" type="info" />
<see-fab position="right-top" :top="24" :right="16" icon="+" />
```

### Size and shape

```html:line-numbers {}
<see-fab size="small" shape="square" type="warning" icon="★" />
```


### Draggable

```html:line-numbers {}
<see-fab icon="✥" type="info" :is-draggable="true" :is-magnet="true" @on-drag-end="onDragEnd" />
```

### Save the edge distances

Drag horizontally and release to snap to an edge. The `save` handler receives `{ left, top, right, bottom }` in pixels after snapping.

```html:line-numbers {}
<see-fab is-draggable drag-axis="x" :is-magnet="true" @on-drag-end="save" />
```

### Keyboard and the tap after a drag

The root has `role="button"`. `tabindex` is `0` when enabled and `-1` when disabled. On H5 only, Enter or Space emits `onClick`; it does not emit when disabled.

If the touch moves more than 3 px from its start on either axis, the trailing tap is ignored once. Exactly 3 px still allows a click. A later click or H5 keyboard activation works normally.

Snapping to an edge happens only when `is-magnet` is `true` and `drag-axis` is `both` or `x`. When `drag-axis` is `y`, the button does not snap left or right after a drag. The side is chosen from the button center: if the center is in the left half of the screen, the button moves to `magnet-gap` from the left edge; otherwise it moves to `magnet-gap` from the right edge.


::: tip Text prop defaults
SeeYouUI ships Chinese literal defaults for many text props (see source @default). English docs mark those defaults as (zh-CN) and give an EN gloss in the description — pass the prop explicitly to localize.
:::

## API

### Props

| Prop | Description | Type | Default | Options |
|------|-------------|------|---------|---------|
| position | Edge preset | `'right-bottom' \| 'left-bottom' \| 'right-top' \| 'left-top'` | `'right-bottom'` | - |
| right | Offset from right (px) | `number` | - | - |
| bottom | Offset from bottom (px) | `number` | - | - |
| left | Offset from left (px) | `number` | - | - |
| top | Offset from top (px) | `number` | - | - |
| icon | Icon | `string` | `'+'` | - |
| text | Label text. Empty shows only the icon | `string` | `''` | - |
| type | Theme type | `'primary' \| 'success' \| 'warning' \| 'error' \| 'info'` | `'primary'` | - |
| size | Size | `'small' \| 'middle' \| 'large'` | `'middle'` | - |
| shape | Shape | `'circle' \| 'square'` | `'circle'` | - |
| z-index | z-index | `number` | `999` | - |
| is-disabled | Disabled | `boolean` | `false` |
| is-draggable | Enable drag positioning | `boolean` | `false` |
| drag-axis | Drag axis (`'x' \| 'y' \| 'both'`) | `FabDragAxis` | `'both'` |
| is-magnet | Snap to nearest horizontal edge on release | `boolean` | `true` |
| magnet-gap | Edge gap when snapped (px) | `number` | `16` | - |
| bg-color | Custom background | `string` | - | - |
| color | Custom foreground | `string` | - | - |
| aria-label | Accessible name (EN gloss: Floating button). Empty uses text, or 悬浮按钮 when text is also empty | `string` | `''` | - |
| is-custom | Custom slot only | `boolean` | `false` | - |

### Events

| Event | Description | Params |
|------|-------------|--------|
| on-click | Click | - |
| on-drag-end | Triggered when dragging ends (after snap) | `offset: { left, top, right, bottom }` |

### Slots

| Name | Description |
|------|-------------|
| default | Custom content (used when `is-custom` is set or the default slot is present) |
