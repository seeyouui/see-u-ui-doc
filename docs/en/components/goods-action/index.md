---
layout: doc
outline: deep
title: GoodsAction
titleTemplate: SeeYouUI - GoodsAction
description: SeeYouUI SeeGoodsAction component
iframeSrc: /pages/seeGoodsAction/index
---

# GoodsAction

> Bottom action bar for product detail pages. Icon buttons on the left, primary actions on the right. Supports badge, safe area, and fixed positioning.

## Platform

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## Example

```html:line-numbers {}
<see-goods-action>
  <see-goods-action-icon icon="💬" text="Chat" @on-click="onChat" />
  <see-goods-action-icon icon="🛒" text="Cart" :badge="5" @on-click="onCart" />
  <see-goods-action-button type="warning" text="Add to Cart" @on-click="onAdd" />
  <see-goods-action-button type="error" text="Buy Now" @on-click="onBuy" />
</see-goods-action>
```

## API

### GoodsAction Props

| Prop | Description | Type | Default |
|------|------|------|--------|
| is-fixed | Fixed bottom | `boolean` | `true` |
| is-safe-area | Safe area | `boolean` | `true` |
| z-index | z-index | `number` | `100` |

### GoodsActionIcon Props

| Prop | Description | Type | Default |
|------|------|------|--------|
| icon | Icon | `string` | `''` |
| text | Text | `string` | `''` |
| badge | Badge | `string \| number` | `''` |
| is-dot | Red dot | `boolean` | `false` |
| is-disabled | Disabled | `boolean` | `false` |

### GoodsActionButton Props

| Prop | Description | Type | Default |
|------|------|------|--------|
| text | Button text | `string` | `''` |
| type | Button type | `'primary' \| 'success' \| 'warning' \| 'error' \| 'info'` | `primary` |
| is-disabled | Disabled | `boolean` | `false` |
| is-loading | Loading | `boolean` | `false` |

### Events

| Component | Event | Description |
|------|------|------|
| GoodsActionIcon | on-click | Icon click |
| GoodsActionButton | on-click | Button click |
