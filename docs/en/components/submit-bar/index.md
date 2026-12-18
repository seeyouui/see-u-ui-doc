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
|------|-------------|------|---------|
| price | Order total amount | `number` | `0` |
| decimal-length | Number of decimal places | `number` | `2` |
| currency | Currency symbol | `string` | `'¥'` |
| label | Text before price | `string` | `'合计：'` |
| suffix-label | Text after price | `string` | `''` |
| button-text | Submit button text | `string` | `'提交订单'` |
| button-type | Submit button theme type | `'primary' \| 'success' \| 'warning' \| 'error' \| 'info'` | `'primary'` |
| is-disabled | Whether submit button is disabled | `boolean` | `false` |
| is-loading | Whether submit button is loading | `boolean` | `false` |
| tip | Top notice bar text | `string` | `''` |
| is-safe-area | Adapt bottom safe area | `boolean` | `true` |
| is-fixed | Fix bar to bottom of viewport | `boolean` | `true` |
| z-index | z-index stacking level | `number` | `100` |
| aria-label | Accessibility label | `string` | `''` |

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
