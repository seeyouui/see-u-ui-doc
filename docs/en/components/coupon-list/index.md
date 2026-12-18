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

## API

### Props

| Prop | Description | Type | Default |
|------|------|------|--------|
| v-model / model-value | Selected coupon id | `string \| number` | `''` |
| coupons | Available coupons | `CouponListItem[]` | `[]` |
| disabled-coupons | Unavailable coupons | `CouponListItem[]` | `[]` |
| enabled-title | Available tab label | `string` | `可使用` |
| disabled-title | Unavailable tab label | `string` | `不可用` |
| is-show-count | Show counts | `boolean` | `true` |
| is-switchable | Allow selection | `boolean` | `true` |
| empty-text | Empty text | `string` | `暂无优惠券` |
| aria-label | Accessibility label | `string` | `''` |

### Events

| Event | Description |
|------|------|
| on-change | Selection changed (tap again to clear) |
| on-click-coupon | Available coupon clicked |
| on-click-disabled | Unavailable coupon clicked |

### Slots

| Name | Description |
|------|------|
| empty | Empty state for available list |
| disabled-empty | Empty state for unavailable list |
