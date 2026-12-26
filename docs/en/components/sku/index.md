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

Each option is available if an in-stock SKU matches it and the selections in all other groups. The current Git version reuses this result when only the quantity changes. Reactive updates to stock or selections refresh the options.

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

```ts:line-numbers {}
const show = ref(false)
const selected = ref<(string | number | null)[]>([])
const num = ref(1)

const goods = {
  title: 'SeeYouUI Merch T-Shirt',
  picture: 'https://www.seeuui.cn/logo.png',
  price: 89,
  originPrice: 129
}

const skuTree = [
  {
    name: 'Color',
    key: 'color',
    values: [
      { id: 'c1', name: 'White', imgUrl: 'https://www.seeuui.cn/logo.png' },
      { id: 'c2', name: 'Black' }
    ]
  },
  {
    name: 'Size',
    key: 'size',
    values: [
      { id: 's1', name: 'S' },
      { id: 's2', name: 'M' },
      { id: 's3', name: 'L' }
    ]
  }
]

const skuList = [
  { id: 1, price: 89, stock: 12, specs: { color: 'c1', size: 's1' } },
  { id: 2, price: 89, stock: 0, specs: { color: 'c1', size: 's2' } },
  { id: 3, price: 99, stock: 5, specs: { color: 'c1', size: 's3' } }
]
```

### Limit purchases and hide the cart button

```html:line-numbers {}
<see-sku
  v-model:show="show"
  v-model:num="num"
  :goods="goods"
  :sku-tree="skuTree"
  :sku-list="skuList"
  :quota="3"
  :is-show-add-cart="false"
  @on-buy="onBuy"
/>
```


::: tip Text prop defaults
SeeYouUI ships Chinese literal defaults for many text props (see source @default). English docs mark those defaults as (zh-CN) and give an EN gloss in the description — pass the prop explicitly to localize.
:::

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| show / v-model:show | Visible | `boolean` | `false` |
| goods | Goods summary info. `null` or a non-object is treated as an empty object | `SeeSkuGoods` | `{}` |
| sku-tree | Specification tree. `null` or a non-array is treated as an empty list. A `null` or non-object spec or spec value is ignored. A `values` list that is not an array is treated as empty | `SeeSkuTreeItem[]` | `[]` |
| sku-list | SKU variant rows. `null` or a non-array is treated as an empty list. A `null` or non-object item, and an item whose `specs` is `null` or not an object, is ignored | `SeeSkuListItem[]` | `[]` |
| model-value / v-model | Selected value IDs (ordered by `sku-tree`). A value that is not an array is treated as no selection | `Array<string \| number \| null>` | `[]` |
| num / v-model:num | Purchase quantity. `NaN`, infinity, `0`, a negative value, or `null` falls back to the start sale quantity. A fractional value is floored. Once a SKU is matched, the quantity is clamped to the stock or quota limit | `number` | `1` |
| start-sale-num | Minimum purchase quantity. `NaN`, infinity, a negative value, or `0` falls back to `1`. A fractional value is floored | `number` | `1` |
| quota | Purchase limit (`0` = unlimited aside from stock). When greater than 0, the quantity maximum is the smaller of stock and the limit; otherwise it is the stock. The maximum is never below the minimum purchase quantity, so if stock or the limit is below the minimum purchase quantity, the maximum stays at the minimum purchase quantity. When no complete SKU is selected, stock is treated as 0 | `number` | `0` |
| currency | Currency symbol | `string` | `'¥'` |
| add-cart-text | Add-to-cart button label (EN gloss: Add to cart) | `string` | `(zh-CN)` |
| buy-text | Buy-now button label (EN gloss: Buy now) | `string` | `(zh-CN)` |
| is-show-add-cart | Whether to show add-to-cart button | `boolean` | `true` |
| is-show-buy | Whether to show buy-now button | `boolean` | `true` |
| is-hide-soldout | Compatibility prop. In the current implementation, unavailable options stay visible and disabled for either value. | `boolean` | `false` |
| is-round | Rounded popup top corners | `boolean` | `true` |
| is-safe-area | Adapt bottom safe area | `boolean` | `true` |
| z-index | z-index stacking level | `number` | `1000` |
| duration | Transition duration (ms) | `number` | `300` |
| aria-label | Accessibility label (EN gloss: Product specs) | `string` | `(zh-CN)` |

### SeeSkuGoods

| Field | Description | Type |
|-------|-------------|------|
| title | Product title | `string` |
| picture | Default preview image URL | `string` |
| price | Default price | `number` |
| originPrice | Original strikethrough price | `number` |

### SeeSkuTreeItem / SeeSkuTreeValue

| Field | Description |
|-------|-------------|
| name / key | Spec group name; `key` matches `skuList[].specs` |
| values[].id / name / imgUrl | Spec option ID, display name, and optional thumbnail |
| values[].isDisabled | Force-disable this option |

### SeeSkuListItem

| Field | Description |
|-------|-------------|
| id | Unique SKU ID |
| price / stock | Variant selling price and stock count |
| specs | Ordered ID array matching `skuTree`, or `key -> id` record |
| originPrice / picture | Optional variant-specific original price and image |

### SeeSkuSelectedDetail

| Field | Description |
|-------|-------------|
| selected | Currently selected spec value ids, in `skuTree` order. An unselected spec is `null` |
| sku | The matched `SeeSkuListItem`, or `null` when there is no complete match |
| goods | The `goods` summary passed to the component |
| num | Current purchase quantity |
| isComplete | Whether a complete SKU is matched. `true` only when `skuTree` is not empty, every spec is selected, and `skuList` contains a matching item |

### Events

| Event | Description | Callback Parameters |
|-------|-------------|---------------------|
| on-select | Triggered when selected specs change | `SeeSkuSelectedDetail` |
| on-add-cart | Triggered when add-to-cart is clicked | `SeeSkuSelectedDetail` |
| on-buy | Triggered when buy-now is clicked | `SeeSkuSelectedDetail` |
| on-open / on-close | Triggered when popup opens / closes | `-` |
| on-overlimit | Triggered when quantity exceeds min/max | `'min' \| 'max'` |
| update:show / update:modelValue / update:num | Two-way binding updates | `-` |

### Slots

| Slot | Description | Scoped Props |
|------|-------------|--------------|
| default | Extra content inside the specification area | `{ selected, sku, num }` |

## Keyboard

The close button and enabled spec options are focusable. Disabled spec options, and the add-to-cart and buy-now buttons when they cannot be used, have `tabindex` `-1` and are removed from the tab order.

On H5, pressing Enter or Space while one of these controls is focused selects a spec option, closes the popup, adds to cart, or buys, and prevents Space from scrolling the page. Repeated keydown events are ignored.
