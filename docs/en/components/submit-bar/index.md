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
| price | Order total amount. Converted to a number; a value of 0, an empty value, or a value that cannot be converted to a number is shown as 0 | `number` | `0` |
| decimal-length | Number of decimal places. A value below 0 is treated as 0; the decimal part is hidden when this is not greater than 0 | `number` | `2` |
| currency | Currency symbol | `string` | `'¥'` |
| label | Text before price (EN gloss: Total:) | `string` | `(zh-CN)` |
| suffix-label | Text after price | `string` | `''` |
| button-text | Submit button text (EN gloss: Submit order) | `string` | `(zh-CN)` |
| button-type | Submit button theme type | `'primary' \| 'success' \| 'warning' \| 'error' \| 'info'` | `'primary'` |
| is-disabled | Whether submit button is disabled | `boolean` | `false` |
| is-loading | Whether submit button is loading | `boolean` | `false` |
| tip | Top notice bar text | `string` | `''` |
| is-safe-area | Adapt bottom safe area | `boolean` | `true` |
| is-fixed | Fix bar to bottom of viewport | `boolean` | `true` |
| z-index | z-index stacking level | `number` | `100` |
| aria-label | Accessibility label. Empty falls back to the fixed Chinese string `提交订单栏` | `string` | `''` |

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
