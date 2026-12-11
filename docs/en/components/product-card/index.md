---
layout: doc
outline: deep
title: ProductCard
titleTemplate: SeeYouUI - ProductCard
description: SeeYouUI SeeProductCard component
iframeSrc: /pages/seeProductCard/index
---

# ProductCard

> Product info card with thumb, title, desc, tags, price/origin price and quantity.

## Platform Support

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## Examples

```html:line-numbers {}
<see-product-card title="T-Shirt" desc="Cotton" thumb="https://www.seeuui.cn/logo.png" :price="89" :origin-price="129" :num="2" :tags="['Hot']" />
```

## API

### Props

| Prop | Description | Type | Default |
|------|------|------|--------|
| title | Title | `string` | `''` |
| desc | Description | `string` | `''` |
| thumb | Thumbnail | `string` | `''` |
| price | Price | `string \| number` | `''` |
| origin-price | Origin price | `string \| number` | `''` |
| num | Quantity | `string \| number` | `''` |
| currency | Currency | `string` | `'¥'` |
| tags | Tags | `string[]` | `[]` |
| is-lazy-load | Lazy load thumb | `boolean` | `true` |
| thumb-radius | Thumb radius | `string` | `'12rpx'` |
| is-clickable | Clickable | `boolean` | `true` |

### Events

| Event | Description |
|------|------|
| on-click | Card clicked |
| on-click-thumb | Thumb clicked |
