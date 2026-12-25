---
layout: doc
outline: deep
title: useZIndex
titleTemplate: SeeYouUI - useZIndex
description: SeeYouUI useZIndex Hook
iframeSrc: /pages/index/index
---

# useZIndex

> Global z-index management hook. Maintains a monotonically increasing counter (starting at 1000) for coordinating layer ordering across multiple popup components.
>
> > Source code: [GitHub](https://github.com/seeyouui/see-u-ui/blob/main/uni_modules/see-u-ui/utils/hooks/useZIndex/index.ts)

## Usage

```ts
import { useZIndex } from 'see-u-ui'

const { currentZIndex, nextZIndex, releaseZIndex } = useZIndex()
const z = nextZIndex() // 1001

// With base z-index
const { nextZIndex: next } = useZIndex(2000)
next() // 2000
```

## API

### `useZIndex(baseZIndex?)`

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| baseZIndex | `number` | `undefined` | Minimum floor for the global counter |

**Returns:**

| Property | Type | Description |
|----------|------|-------------|
| currentZIndex | `Ref<number>` | Current z-index value. When `baseZIndex` is passed, it starts at `baseZIndex - 1`, so the first `nextZIndex()` returns `baseZIndex`. When it is omitted, it starts at the global counter, which defaults to 1000 |
| nextZIndex | `() => number` | Get next incrementing z-index |
| releaseZIndex | `() => void` | Release instance (counter stays monotonic) |
| getCurrentZIndex | `() => number` | Read current z-index |

::: tip Note
The global counter increases monotonically; calling `releaseZIndex` does not decrement it, preventing z-index collisions between older and newly mounted overlays.
:::
