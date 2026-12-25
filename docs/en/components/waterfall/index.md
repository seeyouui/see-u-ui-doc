---
layout: doc
outline: deep
title: Waterfall
titleTemplate: SeeYouUI - Waterfall
description: SeeYouUI SeeWaterfall masonry layout
iframeSrc: /pages/seeWaterfall/index
---

# Waterfall

> Masonry / waterfall layout with multi-column uneven rows.

## Platform Compatibility

| App(vue) | App(nvue) | H5 | Mini Program |
| :------: | :-------: | :-: | :----------: |
|    ✅    |     ✅    | ✅  |      ✅      |

## Examples

### Basic

```html
<see-waterfall :list="list" />
```

### 3 Columns

```html
<see-waterfall :list="list" :columns="3" gap="12rpx" />
```

### Shortest-column Distribute

- distribute=shortest places each item into the current shortest column.
- When height is missing, estimateHeight is used (default 200).

```html
<see-waterfall :list="list" distribute="shortest" :estimate-height="200" />
```

### Custom Item Slot

```html
<see-waterfall :list="list">
  <template #item="{ item, index }">
    <view>
      <image :src="item.image" mode="widthFix" />
      <text>{{ index }} - {{ item.title }}</text>
    </view>
  </template>
</see-waterfall>
```

### Load More

```html
<see-waterfall :list="list" has-more @on-load-more="onLoadMore" />
```

If the intersection observer cannot be created (unsupported platform or creation failure), the component does not throw and does not emit `onLoadMore` automatically. Loading can still be driven from outside with the exposed `resetLoading` method.

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| list | Waterfall data. A non-array is treated as an empty array | WaterfallItem[] | [] |
| columns | Column count. `0` or a value below 1 is treated as 1 column; fractional values are floored; invalid values such as `NaN` or `Infinity` fall back to 2 columns | number | 2 |
| gap | Gap | string | 16rpx |
| hasMore | Show load-more footer | boolean | false |
| distribute | Column strategy index/shortest | string | index |
| estimateHeight | Estimated height for shortest (rpx) | number | 200 |

### WaterfallItem

| Field | Description | Type | Default |
|-------|-------------|------|---------|
| id | Unique id | `string \| number` | - |
| image | Image URL | `string` | - |
| title | Title | `string` | - |
| height | Height used to reserve space (rpx) | `number` | - |

### Events

| Event | Description | Args |
|-------|-------------|------|
| onLoadMore | Footer entered viewport | - |
| onClick | Item clicked (global list index) | (item, index) |

### Slots

| Name | Description | Scope |
|------|-------------|-------|
| item | Custom item (global index) | { item, index } |
| footer | Custom footer | - |

### Expose

| Method | Description |
|------|-------------|
| resetLoading | Reset load-more debounce |
