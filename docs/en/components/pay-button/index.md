---
layout: doc
outline: deep
title: PayButton
titleTemplate: SeeYouUI - PayButton
description: SeeYouUI seePayButton bottom pay bar
iframeSrc: /pages/seePayButton/index
---

# PayButton

Bottom pay bar with payable amount and submit button. Supports loading/disabled, fixed bottom layout, and safe-area padding for checkout flows.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Basic Usage

```vue
<template>
  <see-pay-button :amount="128.5" @onSubmit="onPay" />
</template>
```

## Custom Labels

```vue
<template>
  <see-pay-button
    :amount="99"
    currency="$"
    button-text="Confirm pay"
    tip-text="Incl. shipping"
  />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|--------|------|
| amount | `string \| number` | `''` | Payable amount. A string drops every character except digits, the decimal point and the minus sign; a value that is not a finite number is shown as 0 |
| currency | `string` | `'¥'` | Currency symbol |
| decimals | `number` | `2` | Decimal places. Values below 0 are treated as 0 |
| buttonText | `string` | `''` | Button label (empty = default Pay now) |
| tipText | `string` | `''` | Tip text on the left |
| isLoading | `boolean` | `false` | Loading |
| isDisabled | `boolean` | `false` | Disabled |
| isFixed | `boolean` | `true` | Fixed to bottom with safe area |
| size | `'small' \| 'default' \| 'large'` | `'default'` | Size |
| ariaLabel | `string` | `''` | Accessible label |

## Events

| Event | Payload | Description |
|--------|------|------|
| onSubmit | `(amount: string)` | Pay clicked (not when disabled/loading) |

## Expose

| Field | Type | Description |
|------|------|------|
| displayAmount | `string` | Formatted amount text including currency |
