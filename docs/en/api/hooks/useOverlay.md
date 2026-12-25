---
layout: doc
outline: deep
title: useOverlay
titleTemplate: SeeYouUI - useOverlay
description: SeeYouUI useOverlay Hook
iframeSrc: /pages/index/index
---

# useOverlay

> Overlay/mask state management hook. Computes full-screen fixed overlay styles and handles show/hide lifecycle.
>
> > Source code: [GitHub](https://github.com/seeyouui/see-u-ui/blob/main/uni_modules/see-u-ui/utils/hooks/useOverlay/index.ts)

## Usage

```ts
import { ref } from 'vue'
import { useOverlay } from 'see-u-ui'

const show = ref(false)
const { visible, overlayStyle, handleClick } = useOverlay({
  show,
  opacity: ref(0.5),
  onClick: () => { show.value = false }
})
```

## API

### `useOverlay(options)`

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| options.show | `Ref<boolean>` | — | Show/hide control |
| options.zIndex | `Ref<number>` | - | z-index |
| options.background | `string` | `'var(--see-overlay-bg)'` | Background color |
| options.opacity | `Ref<number>` | `1` | Opacity |
| options.duration | `number` | `300` | Duration (ms) |
| options.isAnimated | `Ref<boolean>` | `true` | Enable animation |
| options.onClick | `() => void` | - | Click callback |

**Returns:**

| Property | Type | Description |
|----------|------|-------------|
| visible | `Ref<boolean>` | Whether the overlay is visible. After `show` becomes `false`, it stays `true` until the leave animation ends: either `duration` elapses, or `onAfterLeave` is called |
| overlayZIndex | `ComputedRef<number>` | Computed z-index. It is `1000` when `zIndex` is omitted or its value is `null` / `undefined` |
| overlayStyle | `ComputedRef<CSSProperties>` | Overlay styles |
| onAfterEnter | `() => void` | Intended to be called when the enter animation finishes. The function body is empty, so calling it does not change `visible` or any other state |
| onAfterLeave | `() => void` | Called when the leave animation finishes; clears the fallback timer and sets visible to false |
| handleClick | `() => void` | Click handler |
