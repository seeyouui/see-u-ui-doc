---
layout: doc
outline: deep
title: CouponList
titleTemplate: SeeYouUI - CouponList
description: SeeYouUI SeeCouponList
iframeSrc: /pages/seeCouponList/index
---

# CouponList

> Coupon list with available / unavailable tabs, selection, and embedded SeeCoupon cards.

## Platform compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Examples

### Basic

```html:line-numbers {}
<see-coupon-list v-model="chosenId" :coupons="coupons" :disabled-coupons="disabledCoupons" @on-change="onChange" />
```

- Enabled rows expose `role="radio"` / `aria-checked`; tabs use `aria-controls` for panels.


::: tip Text prop defaults
SeeYouUI ships Chinese literal defaults for many text props (see source @default). English docs mark those defaults as (zh-CN) and give an EN gloss in the description — pass the prop explicitly to localize.
:::

## API

### Props

| Prop | Description | Type | Default |
|------|------|------|--------|
| v-model / model-value | Selected coupon id | `string \| number` | `''` |
| coupons | Available coupons | `CouponListItem[]` | `[]` |
| disabled-coupons | Unavailable coupons | `CouponListItem[]` | `[]` |
| enabled-title | Available tab label (EN gloss: Available) | `string` | `(zh-CN)` |
| disabled-title | Unavailable tab label (EN gloss: Unavailable) | `string` | `(zh-CN)` |
| is-show-count | Show counts | `boolean` | `true` |
| is-switchable | Allow selection | `boolean` | `true` |
| empty-text | Empty text (EN gloss: No coupons) | `string` | `(zh-CN)` |
| aria-label | Accessibility label. Empty falls back to the fixed Chinese string `优惠券列表` | `string` | `''` |

### CouponListItem

| Field | Description | Type |
|-------|-------------|------|
| id | Unique id | `string \| number` |
| amount / unit / discountText | Amount fields | same as SeeCoupon |
| condition / title / description / validDate | Text fields | `string` |
| status / type / tag | Status and theme | same as SeeCoupon |
| reason | Unavailable reason | `string` |

### Events

| Event | Description | Callback args |
|------|------|------|
| update:modelValue | `v-model` update. Selecting an available coupon emits its `id`; clicking the selected coupon again emits `''` | `(value: string \| number)` |
| on-change | Selection changed (tap again to clear) | `(item: CouponListItem \| null, index: number)` |
| on-click-coupon | Available coupon clicked | `(item: CouponListItem, index: number)` |
| on-click-disabled | Unavailable coupon clicked | `(item: CouponListItem, index: number)` |

### Slots

| Name | Description |
|------|------|
| empty | Empty state for available list |
| disabled-empty | Empty state for unavailable list |
