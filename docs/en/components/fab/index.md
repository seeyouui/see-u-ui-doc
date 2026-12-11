---
layout: doc
outline: deep
title: Fab
titleTemplate: SeeYouUI - Fab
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
```


### Draggable

```html:line-numbers {}
<see-fab icon="✥" type="info" :is-draggable="true" :is-magnet="true" @on-drag-end="onDragEnd" />
```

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
| text | Label text | `string` | `''` | - |
| type | Theme type | `'primary' \| 'success' \| 'warning' \| 'error' \| 'info'` | `'primary'` | - |
| size | Size | `'small' \| 'middle' \| 'large'` | `'middle'` | - |
| shape | Shape | `'circle' \| 'square'` | `'circle'` | - |
| z-index | z-index | `number` | `999` | - |
| is-disabled | Disabled | `boolean` | `false` | - |
| bg-color | Custom background | `string` | - | - |
| color | Custom foreground | `string` | - | - |
| aria-label | Accessible name | `string` | text or "悬浮按钮" | - |
| is-custom | Custom slot only | `boolean` | `false` | - |

### Events

| Event | Description | Params |
|------|-------------|--------|
| on-click | Click | - |

### Slots

| Name | Description |
|------|-------------|
| default | Custom content |
