---
layout: doc
outline: deep
title: useScrollSpy
titleTemplate: SeeYouUI - useScrollSpy
description: SeeYouUI component library useScrollSpy Hook
iframeSrc: /pages/index/index
---

# Scroll Spy（useScrollSpy）

Monitor page or container scroll position with throttling and direction detection.

## Basic Usage

```typescript
import { useScrollSpy } from '@/uni_modules/see-u-ui/utils/hooks/useScrollSpy'

const { scrollTop, isScrolling, scrollDirection } = useScrollSpy()
```

## API

### Options

| Property | Type | Required | Default | Description |
|----------|------|----------|---------|-------------|
| target | string | No | `''` | Scroll container selector (H5 only); falls back to window/page scroll when empty. On H5, if the selector matches no element, it also falls back to `window` |
| throttle | number | No | `0` | Throttle interval (ms). `0` (default) uses `requestAnimationFrame`; `> 0` uses setTimeout throttling (leading + trailing) |

### Returns

| Property | Type | Description |
|----------|------|-------------|
| scrollTop | Ref&lt;number&gt; | Current scroll position (px) |
| isScrolling | Ref&lt;boolean&gt; | Whether scrolling. Set to `true` whenever a scroll position is applied, and set back to `false` 150ms after the last applied update |
| scrollDirection | Ref&lt;'up' \| 'down' \| 'idle'&gt; | Scroll direction, initial value is `'idle'` |

## Examples

### Monitor Page Scroll

```vue
<template>
  <view>
    <text>Current scroll: {{ scrollTop }}px</text>
    <text>Direction: {{ scrollDirection }}</text>
  </view>
</template>

<script setup>
import { useScrollSpy } from '@/uni_modules/see-u-ui/utils/hooks/useScrollSpy'
const { scrollTop, scrollDirection } = useScrollSpy()
</script>
```

### Back to Top Button

```vue
<template>
  <view v-if="scrollTop > 200" class="back-top" @tap="scrollToTop">
    Back to top
  </view>
</template>

<script setup>
import { useScrollSpy } from '@/uni_modules/see-u-ui/utils/hooks/useScrollSpy'
const { scrollTop } = useScrollSpy()

const scrollToTop = () => {
  uni.pageScrollTo({ scrollTop: 0, duration: 300 })
}
</script>
```

### Custom Throttle

```typescript
import { useScrollSpy } from '@/uni_modules/see-u-ui/utils/hooks/useScrollSpy'

// Switch to setTimeout throttling (leading + trailing), at most once every 50ms
const { scrollTop } = useScrollSpy({ throttle: 50 })
```

### Monitor Specific Container

```vue
<template>
  <scroll-view class="container" scroll-y>
    <view v-for="i in 100" :key="i">Item {{ i }}</view>
  </scroll-view>
</template>

<script setup>
import { useScrollSpy } from '@/uni_modules/see-u-ui/utils/hooks/useScrollSpy'
const { scrollTop } = useScrollSpy({ target: '.container' })
</script>
```

## Implementation Details

- H5 platform: registers a `scroll` listener in `onMounted` and unbinds it in `onUnmounted`; listens to the element matched by `target`, or `window` when `target` is empty or the selector matches no element
- Non-H5 platform: uses the `onPageScroll` page-level lifecycle from `@dcloudio/uni-app` (only effective inside page components)
- Defaults to `requestAnimationFrame` throttling; when `throttle > 0`, switches to setTimeout throttling (leading + trailing, so the latest value is never dropped)
- Direction is updated only when a scroll position is applied, by comparing that position with the previously applied position. Native events that are coalesced by throttling and not applied on their own do not each update the direction. If the position is unchanged, the previous direction is kept
- Cleans up event listeners, timers, and `requestAnimationFrame` on unmount to prevent memory leaks
