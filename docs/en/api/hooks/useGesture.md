---
layout: doc
outline: deep
title: useGesture
titleTemplate: SeeYouUI - useGesture
description: SeeYouUI useGesture Hook
iframeSrc: /pages/index/index
---

# useGesture

> Touch gesture detection hook. Supports directional swipe and long-press detection (mutually exclusive).
>
> > Source code: [GitHub](https://github.com/seeyouui/see-u-ui/blob/main/uni_modules/see-u-ui/utils/hooks/useGesture/index.ts)

## Usage

```ts
import { ref, onMounted } from 'vue'
import { useGesture } from 'see-u-ui'

const boxRef = ref(null)
const { isSwiping, bindEvents } = useGesture(boxRef, {
  direction: 'horizontal',
  threshold: 10,
  onSwipe: (dir, dist) => console.log(`${dir}: ${dist}px`),
  onLongPress: () => console.log('long press')
})

onMounted(() => bindEvents())
```

## API

### `useGesture(elementRef, options?)`

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| elementRef | `Ref<HTMLElement \| null>` | — | Target element |
| options.direction | `'horizontal' \| 'vertical' \| 'both'` | `'both'` | Detection direction |
| options.threshold | `number` | `10` | Swipe threshold (px) |
| options.longPressDelay | `number` | `350` | Long press delay (ms) |
| options.onSwipe | `(direction, distance) => void` | - | Swipe callback |
| options.onSwipeStart | `() => void` | - | Swipe start callback |
| options.onSwipeEnd | `(direction, distance) => void` | - | Swipe end callback |
| options.onLongPress | `() => void` | - | Long press callback |
| options.onLongPressEnd | `() => void` | - | Long press end callback |

**Returns:**

| Property | Type | Description |
|----------|------|-------------|
| isSwiping | `Ref<boolean>` | Swiping state |
| swipeDistance | `Ref<number>` | Current swipe distance |
| isLongPressing | `Ref<boolean>` | Long pressing state |
| bindEvents | `() => void` | Bind event listeners |
| unbindEvents | `() => void` | Unbind event listeners |
| reset | `() => void` | Reset state. It clears the long-press timer and resets `isSwiping`, `swipeDistance`, and `isLongPressing`. If a long press is active, it does not call `onLongPressEnd` |

### Type Definitions

```ts
type SwipeDirection = 'left' | 'right' | 'up' | 'down'
type GestureDirection = 'horizontal' | 'vertical' | 'both'
```

::: tip Note
You must call `bindEvents()` manually to attach touch listeners; they are cleaned up automatically on unmount. Swiping past the movement threshold cancels any pending long-press callback.

`onSwipe` and `onSwipeEnd` fire on `touchend` or `touchcancel`, and only if the swipe had started and the distance at the end is still greater than `threshold`. If the finger returns within the threshold, neither callback fires even if `onSwipeStart` already fired. The direction reported at the end is recomputed from the final movement.
:::

::: info Platform notes
`useGesture` listens for touch events through the DOM `addEventListener`, so it only works on H5. On Mini Programs and App, `bindEvents()` / `unbindEvents()` are skipped by conditional compilation: no listeners are attached and no error is thrown.
:::
