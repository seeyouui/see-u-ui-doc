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


### Basic

```html:line-numbers {}
<see-product-card
  title="SeeYouUI T-shirt"
  desc="Cotton / multiple colors"
  thumb="https://www.seeuui.cn/logo.png"
  :price="89"
  :origin-price="129"
  :num="2"
  :tags="['Free shipping', 'Hot']"
  @on-click="onClick"
/>
```

### Linked Sku

Open Sku from ProductCard; write back price/thumb/desc.

```html:line-numbers {}
<see-product-card
  :title="goods.title"
  :desc="skuDesc"
  :thumb="displayThumb"
  :price="displayPrice"
  :origin-price="displayOrigin"
  :num="num"
  :tags="goods.tags"
  @on-click="showSku = true"
/>

<see-sku
  v-model:show="showSku"
  v-model="selected"
  v-model:num="num"
  :goods="skuGoods"
  :sku-tree="skuTree"
  :sku-list="skuList"
  @on-add-cart="onAddCart"
  @on-buy="onBuy"
/>
```

### Readonly currency

```html:line-numbers {}
<see-product-card
  title="Readonly"
  :price="59"
  currency="$"
  :num="3"
  :is-clickable="false"
/>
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
| num | Quantity. A number is shown with an `x` prefix; a string is shown as-is | `string \| number` | `''` |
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

### Slots

| Slot | Description |
|------|-------------|
| thumb / title / desc / tags / price / num | Customize each corresponding card region |
| footer | Custom footer action bar inside the content area |
| bottom | Custom full-width bottom extension below the card body |
