---
layout: doc
outline: deep
title: useRoute
titleTemplate: SeeYouUI - useRoute
description: SeeYouUI component library useRoute Hook
iframeSrc: /pages/index/index
---

# Route Management（useRoute）

Cross-platform routing unified wrapper with automatic params encoding.

## Basic Usage

```typescript
import { useRoute } from '@/uni_modules/see-u-ui/utils/hooks/useRoute'

const {
  navigateTo,
  redirectTo,
  switchTab,
  reLaunch,
  navigateBack,
  currentRoute,
  getQuery
} = useRoute()
```

## API

### Returns

| Property/Method | Type | Description |
|-----------------|------|-------------|
| navigateTo | (options: RouteOptions) => Promise&lt;void&gt; | Navigate to new page (push) |
| redirectTo | (options: RouteOptions) => Promise&lt;void&gt; | Redirect to new page (replace) |
| switchTab | (options: RouteOptions) => Promise&lt;void&gt; | Switch tab page. Uses only `url` and does not append `params` |
| reLaunch | (options: RouteOptions) => Promise&lt;void&gt; | Close all pages and open new page |
| navigateBack | (delta?: number) => Promise&lt;void&gt; | Go back, default delta=1 |
| currentRoute | Ref&lt;{ path: string; params: Record&lt;string, any&gt; }&gt; | Current route info. Each `useRoute` call creates its own record, initially `{ path: '', params: {} }`, and does not read the current page. After `navigateTo`, `redirectTo`, or `reLaunch` succeeds, it stores that call's `url` and `params` (`{}` when `params` is omitted). After `switchTab` succeeds, it stores `url` and sets `params` to `{}`. A failed navigation does not update it. A successful `navigateBack` does not update it either |
| getQuery | &lt;T = Record&lt;string, string&gt;&gt;() =&gt; T | Returns the current page `options` (or `$page.options`). It does not parse the `params` query written by `navigateTo`; that value is a JSON string and must be parsed with `JSON.parse`. Returns an empty object if reading fails |

### RouteOptions

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| url | string | Yes | Target page path |
| params | Record&lt;string, any&gt; | No | Route params, auto encoded |
| events | Record&lt;string, Function&gt; | No | Declared in the options type only. `useRoute` does not pass `events` to the `uni` navigation methods |
| animationType | string | No | Page animation type (APP only). Only `navigateTo` passes it to `uni.navigateTo` |

### animationType Values

| Value | Description |
|-------|-------------|
| auto | Auto select animation |
| none | No animation |
| slide-in-right | Slide in from right |
| slide-in-left | Slide in from left |
| slide-out-right | Slide out to the right |
| slide-out-left | Slide out to the left |
| fade-in | Fade in |
| zoom-out | Zoom out |
| zoom-fade-out | Zoom fade out |
| pop-out | Pop out |

## Examples

### Basic Navigation

```typescript
const { navigateTo } = useRoute()

await navigateTo({ url: '/pages/detail/index' })
```

### Navigate with Params

```typescript
const { navigateTo } = useRoute()

// Params are automatically encodeURIComponent(JSON.stringify(params))
await navigateTo({
  url: '/pages/detail/index',
  params: { id: '123', name: 'test' }
})

// Get params in target page
const { getQuery } = useRoute()
const query = getQuery<{ params?: string }>()
const params = JSON.parse(query.params || '{}') as { id: string; name: string }
console.log(params.id) // '123'
```

### Go Back

```typescript
const { navigateBack } = useRoute()

// Go back 1 page
await navigateBack()

// Go back 2 pages
await navigateBack(2)
```

### Watch Current Route

```typescript
const { currentRoute } = useRoute()

console.log(currentRoute.value.path)
console.log(currentRoute.value.params)
```

## Platform Differences

| Platform | Implementation |
|----------|----------------|
| H5 | uni.navigateTo / uni.redirectTo etc. The source does not switch to vue-router on any platform |
| Mini Program | uni.navigateTo / uni.redirectTo etc. |
| APP | uni.navigateTo / uni.redirectTo etc. |
