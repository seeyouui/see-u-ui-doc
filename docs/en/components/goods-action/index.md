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

## Examples

### Basic

```html:line-numbers {}
<see-goods-action>
  <see-goods-action-icon icon="💬" text="Chat" @on-click="onChat" />
  <see-goods-action-icon icon="🛒" text="Cart" :badge="5" @on-click="onCart" />
  <see-goods-action-button type="warning" text="Add to Cart" @on-click="onAdd" />
  <see-goods-action-button type="error" text="Buy Now" @on-click="onBuy" />
</see-goods-action>
```

### Icon red dot

```html:line-numbers {}
<see-goods-action>
  <see-goods-action-icon icon="⭐" text="Favorite" is-dot @on-click="onFav" />
  <see-goods-action-button text="Buy Now" @on-click="onBuy" />
</see-goods-action>
```

## API

### GoodsAction Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| is-fixed | Fix bar to bottom | `boolean` | `true` |
| is-safe-area | Adapt bottom safe area | `boolean` | `true` |
| z-index | z-index stacking level | `number` | `100` |
| aria-label | Accessibility label. Empty falls back to the fixed Chinese string `商品导航` | `string` | `''` |

### GoodsActionIcon Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| icon | Icon (emoji / icon name) | `string` | `''` |
| text | Label text | `string` | `''` |
| color | Custom icon color | `string` | `''` |
| badge | Badge content. When converted to a number and greater than 99, it is shown as `99+`; a value that cannot be converted to a number is shown as-is | `string \| number` | `''` |
| is-dot | Show red dot indicator | `boolean` | `false` |
| is-disabled | Whether disabled | `boolean` | `false` |
| aria-label | Accessibility label. Empty falls back to text, then the fixed Chinese string `操作` when text is also empty | `string` | `''` |

### GoodsActionButton Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| text | Button text | `string` | `''` |
| type | Preset button type | `'primary' \| 'success' \| 'warning' \| 'error' \| 'info'` | `'primary'` |
| color | Custom button background color | `string` | `''` |
| is-disabled | Whether disabled | `boolean` | `false` |
| is-loading | Whether loading | `boolean` | `false` |
| aria-label | Accessibility label. Empty falls back to text, then the fixed Chinese string `操作按钮` when text is also empty | `string` | `''` |

### Events

| Component | Event | Description |
|-----------|-------|-------------|
| GoodsActionIcon | on-click | Triggered when icon item is clicked |
| GoodsActionButton | on-click | Triggered when action button is clicked |

### Slots

| Component | Slot | Description |
|-----------|------|-------------|
| GoodsAction | default | Action icons and buttons |
| GoodsActionIcon | icon | Custom icon content |
| GoodsActionIcon | default | Custom label text |
| GoodsActionButton | default | Custom button content |
