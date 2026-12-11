---
layout: doc
outline: deep
title: SubmitBar
titleTemplate: SeeYouUI - SubmitBar
description: SeeYouUI SeeSubmitBar component
iframeSrc: /pages/seeSubmitBar/index
---

# SubmitBar

> Bottom order submit bar with price, tip, and submit button. Supports safe area and fixed positioning.

## Platform

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## Example

```html:line-numbers {}
<see-submit-bar :price="30.5" button-text="Submit" @on-submit="onSubmit" />
```

## API

### Props

| Prop | Description | Type | Default |
|------|------|------|--------|
| price | Amount | `number` | `0` |
| decimal-length | Decimal places | `number` | `2` |
| currency | Currency symbol | `string` | `¥` |
| label | Label before price | `string` | `合计：` |
| button-text | Button text | `string` | `提交订单` |
| is-disabled | Disabled | `boolean` | `false` |
| is-loading | Loading | `boolean` | `false` |
| tip | Tip text | `string` | `''` |
| is-safe-area | Safe area | `boolean` | `true` |
| is-fixed | Fixed bottom | `boolean` | `true` |

### Events

| Event | Description |
|------|------|
| on-submit | Submit click |
