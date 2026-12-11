---
layout: doc
outline: deep
title: CouponCell
titleTemplate: SeeYouUI - CouponCell
description: SeeYouUI SeeCouponCell coupon entry cell
iframeSrc: /pages/seeCouponCell/index
---

# CouponCell

> Settlement-page coupon entry cell. Shows the selected discount or available count; tap to open CouponList. Aligned with CouponList `coupons` / `chosenId`.

## Platform compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Examples

### Available (none selected)

```html:line-numbers {}
<see-coupon-cell :coupons="coupons" @on-click="openList" />
```

### Selected

```html:line-numbers {}
<see-coupon-cell :coupons="coupons" :chosen-id="1" currency="¥" @on-click="openList" />
```

### Empty

```html:line-numbers {}
<see-coupon-cell :coupons="[]" :editable="false" />
```

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| title | Left title | `string` | `优惠券` |
| editable | Clickable (shows arrow) | `boolean` | `true` |
| border | Bottom border | `boolean` | `true` |
| currency | Currency symbol | `string` | `¥` |
| coupons | Available coupons | `CouponListItem[]` | `[]` |
| chosen-id | Selected coupon id | `string | number` | `''` |
| empty-text | Right text when empty | `string` | `暂无可用` |
| count-text | Right text when available; `{count}` placeholder | `string` | `有 {count} 张可用` |
| aria-label | Accessibility label | `string` | `''` |

### Events

| Event | Description |
|------|-------------|
| on-click | Cell tap (when editable) |

### Slots

| Name | Description |
|------|-------------|
| title | Custom left title |
| value | Custom right text (scope: text / selected / coupon) |
| extra | Custom right area (default arrow) |
