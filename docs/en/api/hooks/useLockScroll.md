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

Force-reset global lock state. Use on page navigation or keep-alive scenarios.

::: info Cross-platform
Only H5 modifies `body` styles to lock scrolling. Mini-program / App have no DOM, so `useLockScroll` / `resetLockScroll` only track lock state and counts and are safe to call (use `@touchmove.stop.prevent` on the overlay or `page-meta` to prevent scroll-through).
:::

::: tip Note
When multiple components lock scrolling simultaneously, reference counting ensures `body` scroll is restored only after every lock is released. Locks are automatically released on unmount.
:::

::: info Cross-Platform Note
Only H5 mutates `body` styles to lock scroll. Mini Programs and App have no DOM, so `useLockScroll` / `resetLockScroll` safely maintain lock state and reference counts only (to block scroll-through on Mini Programs, use `@touchmove.stop.prevent` on the overlay or `page-meta`).
:::
