---
layout: doc
outline: deep
title: useLockScroll
titleTemplate: SeeYouUI - useLockScroll
description: SeeYouUI useLockScroll Hook
iframeSrc: /pages/index/index
---

# useLockScroll

> Background scroll lock management hook with global reference counting. Multiple overlays can independently lock/unlock without conflicts.
>
> > Source code: [GitHub](https://github.com/seeyouui/see-u-ui/blob/main/uni_modules/see-u-ui/utils/hooks/useLockScroll/index.ts)

## Usage

```ts
import { ref } from 'vue'
import { useLockScroll } from 'see-u-ui'

const isShow = ref(false)
const { locked, lock, unlock } = useLockScroll(isShow)
```

## API

### `useLockScroll(isLocked)`

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| isLocked | `Ref<boolean>` | — | Reactive lock state |

**Returns:**

| Property | Type | Description |
|----------|------|-------------|
| locked | `Ref<boolean>` | Current lock state |
| lock | `() => void` | Manual lock |
| unlock | `() => void` | Manual unlock |

### `resetLockScroll()`

Force-reset the global lock state: set the lock count to 0 and restore the body styles. Use on page navigation or keep-alive scenarios.

On H5, the first lock saves `document.documentElement.scrollTop` or `document.body.scrollTop`, and sets `body` to `overflow: hidden`, `position: fixed`, `top` to the negative scroll position, and `width: 100%`. The last unlock restores those styles and writes the saved scroll position back. `resetLockScroll()` restores the `body` styles only and does not write the saved scroll position back.

::: info Cross-platform
Only H5 modifies `body` styles to lock scrolling. Mini-program / App have no DOM, so `useLockScroll` / `resetLockScroll` only track lock state and counts and are safe to call (use `@touchmove.stop.prevent` on the overlay or `page-meta` to prevent scroll-through).
:::

::: tip Note
When multiple components lock scrolling simultaneously, reference counting ensures `body` scroll is restored only after every lock is released. Locks are automatically released on unmount.
:::
