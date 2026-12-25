---
layout: doc
outline: deep
title: BankCard
titleTemplate: SeeYouUI - BankCard
description: SeeYouUI seeBankCard bank card display
iframeSrc: /pages/seeBankCard/index
---

# BankCard

Bank card display for payment method lists: bank name, card type, masked/full number, and holder.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Basic Usage

```vue
<template>
  <see-bank-card
    bank-name="SeeYou Bank"
    card-number="6222021234567890"
    card-type="debit"
    holder-name="MIKE GAO"
    @onClick="onPick"
  />
</template>
```

## Full Number and Selected

```vue
<template>
  <see-bank-card
    bank-name="Ocean Pay"
    card-number="6228480402564890018"
    card-type="credit"
    :is-masked="false"
    is-selected
    background="linear-gradient(135deg, #f6d365 0%, #fda085 100%)"
  />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| bankName | `string` | `''` | Bank name; when empty, shows the locale text “银行卡” / “Bank card” |
| cardNumber | `string` | `''` | Card number (digits; grouped for display) |
| cardType | `'debit' \| 'credit' \| 'savings' \| ''` | `''` | Card type |
| holderName | `string` | `''` | Cardholder name |
| isMasked | `boolean` | `true` | Mask middle digits (keep first/last 4). If 8 or fewer digits remain after non-digits are removed, the full number is shown even when this is `true` |
| isSelected | `boolean` | `false` | Selected state |
| isDisabled | `boolean` | `false` | Disable click |
| background | `string` | `''` | Card background (CSS color or gradient) |
| ariaLabel | `string` | `''` | Accessible label |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| onClick | `()` | Card clicked (not emitted when disabled) |

## Expose

| Field | Type | Description |
|-------|------|-------------|
| displayNumber | `string` | Formatted/masked number currently shown |
