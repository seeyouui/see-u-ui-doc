---
layout: doc
outline: deep
title: BillCard
titleTemplate: SeeYouUI - BillCard
description: SeeYouUI component library seeBillCard bill card component
iframeSrc: /pages/seeBillCard/index
---

# BillCard

Bill card: shows the bill title, bill number (copyable), billing period, amount due, due date and overdue days. Supports unpaid/paid/overdue/refunded statuses and an action button. Useful for utility bills, credit card bills and payment history lists.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  | Mini Program |
| `:-------:` | `:--------:` | :--: | :----------: |
| `✅` | `✅` |  ✅  |      ✅      |

## Basic Usage

```vue
<template>
  <see-bill-card
    title="December electricity bill"
    bill-no="BILL202612250001"
    period="2026-12-01 to 2026-12-31"
    :amount="236.5"
    due-date="2027-01-10"
    @onAction="onAction"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onAction = (status) => console.log('action', status)
const onCopy = (no) => console.log('copy', no)
const onClick = () => console.log('click')
</script>
```

When billNo is empty the bill number and copy button are hidden; when period is empty the billing period is hidden; when dueDate is empty the due date is hidden. When period and dueDate are both empty and the overdue days are not shown, the info block is hidden. When currency is an empty string the currency symbol is hidden.

Clicking the action button emits onAction with the current status (an invalid status falls back to unpaid) and does not emit onClick; clicking the rest of the card emits onClick.

## Copying the Bill Number

Clicking the copy button copies the bill number with `uni.setClipboardData` and emits onCopy with the bill number after a successful copy; clicking the copy button does not emit onClick. When isCopyable is false the copy button is hidden, and copyText customizes the copy button text. When isDisabled is true the copy button is hidden, and calling the exposed copy does not copy.

## Amount and Overdue Rules

- amount is converted to a number; negative values are treated as 0, and values that cannot be converted to a finite number (such as NaN or Infinity) are treated as 0.
- decimals is converted to a number, then floored and clamped to the range 0-4; values that cannot be converted to a finite number are treated as 2. The amount is rounded to decimals decimal places.
- overdueDays is converted to a number, then floored and clamped to be no less than 0; values that cannot be converted to a finite number are treated as 0.
- "N day(s) overdue" is shown only when status is overdue and the normalized overdueDays is greater than 0.

## Status

```vue
<template>
  <see-bill-card title="November water bill" bill-no="BILL202611250002" :amount="58" due-date="2026-12-10" :overdue-days="15" status="overdue" />
  <see-bill-card title="November gas bill" bill-no="BILL202611250003" :amount="120.8" status="paid" />
  <see-bill-card title="October broadband bill" bill-no="BILL202610250004" :amount="99" status="refunded" />
</template>
```

The status label shows "Unpaid" for unpaid, "Paid" for paid, "Overdue" for overdue and "Refunded" for refunded. The action button text is "Pay" for unpaid, "Pay now" for overdue, "View bill" for paid and "View refund" for refunded. An invalid status falls back to unpaid. Use buttonText to customize the button text.

## Hidden Button and Disabled

```vue
<template>
  <see-bill-card title="December property fee" :amount="320" :is-show-button="false" />
  <see-bill-card title="December property fee" bill-no="BILL202612250005" :amount="320" is-disabled />
</template>
```

When isDisabled is true, the action button is greyed out and does not emit onAction, clicking the card does not emit onClick, and the copy button is hidden.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | `''` | Bill title |
| `billNo` | `string` | `''` | Bill number; hidden when empty |
| `period` | `string` | `''` | Billing period text; hidden when empty |
| `amount` | `number \| string` | `0` | Amount due. Negative values are treated as 0; non-finite values are treated as 0 |
| `decimals` | `number \| string` | `2` | Amount decimal places. Floored and clamped to 0-4; non-finite values are treated as 2 |
| `currency` | `string` | `'¥'` | Currency symbol; hidden when an empty string |
| `dueDate` | `string` | `''` | Due date text; hidden when empty |
| `overdueDays` | `number \| string` | `0` | Overdue days. Floored and clamped to be no less than 0; non-finite values are treated as 0; shown only for the overdue status when greater than 0 |
| `status` | `'unpaid' \| 'paid' \| 'overdue' \| 'refunded'` | `'unpaid'` | Status; invalid values fall back to unpaid |
| `buttonText` | `string` | `''` | Custom button text; the built-in text for the status is used when empty |
| `copyText` | `string` | `''` | Custom copy button text; the built-in text is used when empty |
| `isCopyable` | `boolean` | `true` | Whether to show the copy bill number button |
| `isShowButton` | `boolean` | `true` | Whether to show the action button |
| `isDisabled` | `boolean` | `false` | Whether to disable card clicks, copying and the action button |
| `ariaLabel` | `string` | `''` | Accessible label; when empty it joins "Bill", title, bill number and status text with spaces |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onAction` | `status: BillCardStatus` | Action button clicked (does not emit onClick; not emitted when disabled) |
| `onCopy` | `billNo: string` | Emitted after the bill number is copied successfully (does not emit onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `BillCardStatus` | Current status (invalid values fall back to unpaid) |
| `amount` | `number` | Normalized amount due |
| `amountText` | `string` | Formatted amount text (without the currency symbol) |
| `copy` | `() => void` | Copy the bill number (does nothing when disabled or not copyable) |
