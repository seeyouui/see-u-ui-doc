---
layout: doc
outline: deep
title: Sku
titleTemplate: SeeYouUI - Sku
description: SeeYouUI SeeSku product SKU picker
iframeSrc: /pages/seeSku/index
---

# Sku

> Product SKU picker popup: spec tree, stock-aware options, quantity stepper, add-to-cart / buy. Built with SeePopup + SeeNumberBox.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Examples

### Basic

```html:line-numbers {}
<see-sku
  v-model:show="show"
  v-model="selected"
  v-model:num="num"
  :goods="goods"
  :sku-tree="skuTree"
  :sku-list="skuList"
  @on-buy="onBuy"
  @on-add-cart="onAddCart"
/>
```


### Quota / buy-only / hide sold-out

```html:line-numbers {}
<see-sku v-model:show="show" :quota="3" ... />
<see-sku v-model:show="show" :is-show-add-cart="false" ... />
<see-sku v-model:show="show" :is-hide-soldout="true" ... />
```

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| show / v-model:show | Visible | `boolean` | `false` |
| goods | Goods info | `SeeSkuGoods` | `{}` |
| sku-tree | Spec tree | `SeeSkuTreeItem[]` | `[]` |
| sku-list | SKU rows | `SeeSkuListItem[]` | `[]` |
| model-value / v-model | Selected value ids | `Array<string \| number \| null>` | `[]` |
| num / v-model:num | Quantity | `number` | `1` |
| start-sale-num | Min quantity | `number` | `1` |
| quota | Purchase limit (0 = unlimited aside from stock) | `number` | `0` |
| currency | Currency | `string` | `'¥'` |
| add-cart-text | Add-to-cart label | `string` | `'加入购物车'` |
| buy-text | Buy label | `string` | `'立即购买'` |
| is-show-add-cart | Show add-to-cart | `boolean` | `true` |
| is-show-buy | Show buy | `boolean` | `true` |
| is-hide-soldout | Hide zero-stock values | `boolean` | `false` |
| is-round | Round popup | `boolean` | `true` |
| is-safe-area | Safe area | `boolean` | `true` |
| z-index | z-index | `number` | `1000` |
| duration | Animation ms | `number` | `300` |
| aria-label | A11y label | `string` | `'商品规格'` |

### Events

| Event | Description | Args |
|------|-------------|------|
| on-select | Spec changed | `SeeSkuSelectedDetail` |
| on-add-cart | Add to cart | `SeeSkuSelectedDetail` |
| on-buy | Buy now | `SeeSkuSelectedDetail` |
| on-open / on-close | Open / close | - |
| on-overlimit | Quantity overlimit | `'min' \| 'max'` |

### Slots

| Name | Description | Scope |
|------|-------------|-------|
| default | Extra content | `{ selected, sku, num }` |
