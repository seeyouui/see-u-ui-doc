---
layout: doc
outline: deep
title: FloatingPanel
titleTemplate: SeeYouUI - FloatingPanel
description: SeeYouUI SeeFloatingPanel floating panel
iframeSrc: /pages/seeFloatingPanel/index
---

# FloatingPanel

> A bottom floating panel that can be dragged between anchors. Useful for map details and product guides.

## Platform

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## Examples

```html:line-numbers {}
<see-floating-panel>
  <view>Panel content</view>
</see-floating-panel>
```

```html:line-numbers {}
<see-floating-panel v-model:height="height" :anchors="[100, 320, 560]">
  <view>Height {{ height }}</view>
</see-floating-panel>
```

```html:line-numbers {}
<see-floating-panel :is-content-draggable="false">
  <view>Content is not draggable</view>
</see-floating-panel>
```

## Keyboard

The header drag bar has `tabindex="0"` and can be focused with Tab. On H5, ArrowUp / ArrowRight move to the next higher anchor, ArrowDown / ArrowLeft move to the next lower anchor, Home jumps to the first anchor, and End jumps to the last anchor.

## API

### Props

| Prop | Description | Type | Default |
|------|------|------|--------|
| height | Current height (px), v-model:height | number | 0 (first anchor) |
| anchors | Anchor heights (px). Each item is converted to a number; a value that cannot be converted, or that is 0, is treated as 0, and a negative value is treated as 0. The list is then sorted from low to high. When omitted or empty, the default anchors are used | number[] | [100, windowHeight*0.6] |
| duration | Transition seconds | number | 0.3 |
| is-content-draggable | Allow dragging content | boolean | true |
| is-lock-scroll | Lock background scroll when idle | boolean | false |
| is-safe-area | Bottom safe area | boolean | true |
| z-index | z-index | number | 999 |
| custom-class | Custom class | string | '' |
| aria-label | Root aria-label. Empty falls back to the fixed Chinese string `浮动面板` | string | '' |
| aria-header-label | Drag handle aria-label. Empty falls back to the fixed Chinese string `拖动调整高度` | string | '' |

### Events

| Event | Description |
|------|------|
| update:height | Height sync |
| on-height-change | Fired after drag snap, `{ height }` |

### Methods

| Method | Description |
|------|------|
| snapTo | Jump to an anchor index or height. If the argument is an integer within the anchor index range and is not equal to any anchor height, it is treated as an index; otherwise it is treated as a height. So when an anchor height itself equals a valid index, that number is treated as a height |

### Slots

| Name | Description |
|------|------|
| default | Panel content |
| header | Custom header |

## Theming

Shadow uses `--see-floating-panel-shadow` (deepened in dark mode).
