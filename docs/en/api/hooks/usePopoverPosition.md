---
layout: doc
outline: deep
title: usePopoverPosition
titleTemplate: SeeYouUI - usePopoverPosition
description: SeeYouUI usePopoverPosition Hook
iframeSrc: /pages/index/index
---

# usePopoverPosition

> Popover/tooltip positioning hook. Supports 12 directional positions with automatic boundary detection and flipping.
>
> > Source code: [GitHub](https://github.com/seeyouui/see-u-ui/blob/main/uni_modules/see-u-ui/utils/hooks/usePopoverPosition/index.ts)

## Usage

On H5, refs can point to native elements or uni-app views with a DOM root. Measure after both elements are mounted and visible. After a visibility change, wait for `nextTick()` before calling `updatePosition()`.

```vue
<template>
  <view ref="triggerRef">Trigger</view>
  <view ref="popoverRef" :style="popoverStyle">
    <view class="arrow" :style="arrowStyle" />
    Popover content
  </view>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { usePopoverPosition } from 'see-u-ui'

const triggerRef = ref(null)
const popoverRef = ref(null)

const { popoverStyle, arrowStyle, updatePosition } = usePopoverPosition({
  triggerRef,
  popoverRef,
  position: ref('top'),
  offset: ref(12)
})

onMounted(updatePosition)
</script>
```

## Supported Positions

```
top-left    top    top-right
left-top                   right-top
left                       right
left-bottom                right-bottom
bottom-left bottom bottom-right
```

## API

### `usePopoverPosition(options)`

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| options.triggerRef | `Ref<HTMLElement \| null>` | — | Trigger element |
| options.popoverRef | `Ref<HTMLElement \| null>` | — | Popover element |
| options.position | `MaybeRef<PopoverPosition>` | — | Position |
| options.offset | `MaybeRef<number>` | `12` | Offset (rpx) |
| options.arrowSize | `MaybeRef<number>` | `10` | Arrow size (rpx) |

**Returns:**

| Property | Type | Description |
|----------|------|-------------|
| computedPosition | `Ref<PopoverPosition>` | Computed position (may flip). When `position` changes, it is set to the new requested value, but the coordinates are not recalculated. Call `updatePosition` again to move the popover and run the boundary flip |
| popoverStyle | `ComputedRef<CSSProperties>` | Contains only `position: fixed` and `zIndex: 2000`, not `top` / `left`. `updatePosition` writes the coordinates directly to the popover element's `style.top` and `style.left` |
| arrowStyle | `ComputedRef<CSSProperties>` | Arrow styles |
| updatePosition | `() => void` | Recalculates the position and writes `top` / `left` onto the popover element. Does nothing when `popoverRef` is empty |
| triggerRect | `Ref<Rect>` | Trigger element rect |

::: tip
Auto-flips to opposite side when overflowing viewport (16px padding). rpx values auto-convert to px.
:::

### `Rect`

Type of `triggerRect`. The fields come from the trigger element's `getBoundingClientRect()`, relative to the viewport. The initial value is all zeros, and it updates after the trigger element is measured.

| Field | Type | Description |
|-------|------|-------------|
| top | `number` | Distance from the top of the viewport |
| left | `number` | Distance from the left of the viewport |
| width | `number` | Width |
| height | `number` | Height |
| bottom | `number` | Distance from the top of the viewport to the bottom edge |
| right | `number` | Distance from the left of the viewport to the right edge |

### `PopoverPosition`

```ts
type PopoverPosition =
  | 'top' | 'top-left' | 'top-right'
  | 'bottom' | 'bottom-left' | 'bottom-right'
  | 'left' | 'left-top' | 'left-bottom'
  | 'right' | 'right-top' | 'right-bottom'
```
