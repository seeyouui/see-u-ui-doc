---
layout: doc
outline: deep
title: ReceiptCard
titleTemplate: SeeYouUI - ReceiptCard
description: SeeYouUI component library seeReceiptCard receipt card component
iframeSrc: /pages/seeReceiptCard/index
---

# ReceiptCard

Receipt card: shows the merchant name, receipt number, transaction time, item list and total amount, supports pending/issued/void statuses and an action button, commonly used for purchase receipts, electronic vouchers and invoice records.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  |  Mini Program  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## Basic Usage

```vue
<template>
  <see-receipt-card
    merchant="See 咖啡"
    receipt-no="R20261225001"
    time-text="2026-12-25 12:30"
    :amount="36.5"
    :items="items"
    @onAction="onAction"
    @onClick="onClick"
  />
</template>

<script setup>
const items = [
  { label: '拿铁', value: '¥22.00' },
  { label: '可颂', value: '¥14.50' }
]
const onAction = (status) => console.log('action', status)
const onClick = () => console.log('click')
</script>
```

When receiptNo or timeText is empty, the receipt number or transaction time row is hidden. Each entry in items has a label and a value, and is shown between the receipt info and the total.

Clicking the action button emits onAction with the current status (an invalid status falls back to issued) and does not emit onClick; clicking the rest of the card emits onClick.

## Value and Item Rules

- amount is clamped to 0 or more; a value that is not a finite number (such as NaN or Infinity) is treated as 0, and it is formatted with the number of decimal places given by decimals.
- decimals is floored and clamped between 0 and 4; a value that is not a finite number is treated as 2.
- When items is not an array it is treated as an empty array; entries that are not objects are ignored; entries whose label and value are both empty are not shown. label and value are converted to strings for display.

## Status

```vue
<template>
  <see-receipt-card merchant="See 书店" receipt-no="R20261225002" :amount="58" status="pending" />
  <see-receipt-card merchant="See 超市" receipt-no="R20261225003" :amount="12.8" status="void" />
</template>
```

The status tag and action button text follow the status: pending shows "Pending"/"Request", issued shows "Issued"/"View", and void shows "Voided"/"Voided". In the void status the total amount is struck through, the button is greyed out and clicking it does not emit onAction. An invalid status falls back to issued. Use buttonText to customize the button text.

## Hidden Button and Disabled

```vue
<template>
  <see-receipt-card merchant="See 咖啡" :amount="20" :is-show-button="false" />
  <see-receipt-card merchant="See 咖啡" :amount="20" status="pending" is-disabled />
</template>
```

When isDisabled is true, the action button is greyed out and clicking it does not emit onAction, and clicking the card does not emit onClick.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `merchant` | `string` | `''` | Merchant name |
| `receiptNo` | `string` | `''` | Receipt number; hidden when empty |
| `timeText` | `string` | `''` | Transaction time text; hidden when empty |
| `amount` | `number \| string` | `0` | Total amount. Clamped to 0 or more; a value that is not a finite number is treated as 0 |
| `decimals` | `number` | `2` | Decimal places of the amount. Floored and clamped between 0 and 4; a value that is not a finite number is treated as 2 |
| `currency` | `string` | `'¥'` | Currency symbol |
| `items` | `ReceiptCardItem[]` | `[]` | Item list, each with `label` and `value`; a non-array is treated as empty and invalid entries are ignored |
| `status` | `'pending' \| 'issued' \| 'void'` | `'issued'` | Status; invalid values fall back to issued |
| `buttonText` | `string` | `''` | Custom button text; uses the built-in text for the status when empty |
| `isShowButton` | `boolean` | `true` | Whether to show the action button |
| `isDisabled` | `boolean` | `false` | Whether to disable clicks and the action button |
| `ariaLabel` | `string` | `''` | Accessibility label; joined from the receipt label, merchant, receipt number and status text with spaces when empty |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onAction` | `status: ReceiptCardStatus` | Action button clicked (does not emit onClick; not emitted when void or disabled) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `ReceiptCardStatus` | Current status (invalid values fall back to issued) |
| `amount` | `string` | Formatted total amount (without the currency symbol) |
| `itemCount` | `number` | Number of valid items |
