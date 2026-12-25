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

## Examples

### Basic

```html:line-numbers {}
<see-submit-bar :price="30.5" button-text="Submit" @on-submit="onSubmit" />
```

### With tip

```html:line-numbers {}
<see-submit-bar :price="128" tip="Your shipping address is outside the delivery area" button-text="Checkout" />
```


::: tip Text prop defaults
SeeYouUI ships Chinese literal defaults for many text props (see source @default). English docs mark those defaults as (zh-CN) and give an EN gloss in the description — pass the prop explicitly to localize.
:::

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| price | Order total amount. Converted to a number; a value of 0, an empty value, or a value that cannot be converted to a number is shown as 0. A negative, `NaN`, or infinite value is treated as 0 and then formatted with the normalized `decimalLength`. It is shown as `0.00` when the decimal length is 2, and as `0` when the decimal length is 0 | `number` | `0` |
| decimal-length | Number of decimal places. A value below 0 is treated as 0; the decimal part is hidden when this is not greater than 0. `null`, `undefined`, `NaN`, `Infinity`, or a non-numeric value falls back to 2; a fractional value is floored, and the maximum is 100 | `number` | `2` |
| currency | Currency symbol. `null` shows the default `¥` | `string` | `'¥'` |
| label | Text before price (EN gloss: Total:). `null` shows the default | `string` | `(zh-CN)` |
| suffix-label | Text after price | `string` | `''` |
| button-text | Submit button text (EN gloss: Submit order). `null` shows the default | `string` | `(zh-CN)` |
| button-type | Submit button theme type | `'primary' \| 'success' \| 'warning' \| 'error' \| 'info'` | `'primary'` |
| is-disabled | Whether submit button is disabled | `boolean` | `false` |
| is-loading | Whether submit button is loading | `boolean` | `false` |
| tip | Top notice bar text | `string` | `''` |
| is-safe-area | Adapt bottom safe area | `boolean` | `true` |
| is-fixed | Fix bar to bottom of viewport | `boolean` | `true` |
| z-index | z-index stacking level | `number` | `100` |
| aria-label | Accessibility label. Empty falls back to the fixed Chinese string `提交订单栏` | `string` | `''` |

### Keyboard and accessibility

The submit control is a native `button` and can be focused with Tab. When disabled or loading it exposes `aria-disabled` and does not emit `on-submit`. On H5, Enter or Space submits while the button is focused.

### Events

| Event | Description |
|-------|-------------|
| on-submit | Triggered when submit button is clicked |

### Slots

| Slot | Description |
|------|-------------|
| default | Custom left price summary area |
| tip | Custom top tip banner |
| button | Custom right submit button |
