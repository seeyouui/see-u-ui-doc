---
layout: doc
outline: deep
title: ExpenseCard
titleTemplate: SeeYouUI - ExpenseCard
description: SeeYouUI component library seeExpenseCard expense card component
iframeSrc: /pages/seeExpenseCard/index
---

# ExpenseCard

Expense card: shows the expense title, expense number (copyable), applicant, category, date, amount (currency symbol and formatted value), item count and note. Supports draft/pending/approved/rejected/paid statuses; draft shows edit and submit buttons, rejected shows view details and edit buttons, and other statuses show a view details button. Useful for enterprise OA reimbursement, expense claims and finance review lists.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  | Mini Program |
| `:-------:` | `:--------:` | :--: | :----------: |
| `✅` | `✅` |  ✅  |      ✅      |

## Basic Usage

```vue
<template>
  <see-expense-card
    title="Shanghai business trip"
    expense-no="BX202612250001"
    applicant="Zhang San"
    category="Travel"
    date="2026-12-25"
    :amount="3280.5"
    :item-count="4"
    note="Round-trip train tickets and two hotel nights"
    status="draft"
    @onSubmit="onSubmit"
    @onEdit="onEdit"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onSubmit = () => console.log('submit')
const onEdit = (status) => console.log('edit', status)
const onCopy = (no) => console.log('copy', no)
const onClick = () => console.log('click')
</script>
```

When expenseNo is empty the expense number and copy button are hidden; when applicant, category or date is empty, the applicant, category or date is hidden respectively, and the info area is hidden when all three are hidden. The amount is always shown with thousands separators. When currency is an empty string only the amount number is shown. When itemCount is 0 after normalization the item count is hidden. When note is empty the note is hidden; the note shows at most 2 lines with overflow truncated.

In the draft status, clicking the edit button emits onEdit and clicking the submit button emits onSubmit; in the rejected status, clicking the view details button emits onDetail and clicking the edit button emits onEdit; in other statuses, clicking the view details button emits onDetail. onEdit and onDetail receive the current status. None of these button clicks emit onClick; clicking elsewhere on the card emits onClick.

## Copy Expense Number

Clicking the copy button copies the expense number with `uni.setClipboardData` and emits onCopy with the expense number after a successful copy; clicking the copy button does not emit onClick. When isCopyable is false the copy button is hidden, and copyText customizes the copy button text. When isDisabled is true the copy button is hidden and calling the exposed copy does not copy.

## Amount and Item Count Rules

- amount is converted to a number first; negative values are treated as 0, and values that cannot be converted to a finite number (such as NaN or Infinity) are treated as 0.
- decimals is converted to a number first, then floored and clamped to 0-4; non-finite values are treated as 2. The amount is rounded to decimals places, and a comma is inserted every three digits of the integer part.
- itemCount is converted to a number and floored; negative values, non-finite values or values below 1 hide the item count.

## Status

```vue
<template>
  <see-expense-card title="Client dinner" expense-no="BX202612250002" applicant="Li Si" :amount="12600" status="pending" @onDetail="onDetail" />
  <see-expense-card title="Office supplies" expense-no="BX202612250003" applicant="Wang Wu" :amount="560" status="approved" @onDetail="onDetail" />
  <see-expense-card title="Team building" expense-no="BX202612250004" applicant="Zhao Liu" :amount="2400" status="rejected" @onEdit="onEdit" @onDetail="onDetail" />
  <see-expense-card title="Training fee" expense-no="BX202612250005" applicant="Zhang San" :amount="1800" status="paid" @onDetail="onDetail" />
</template>

<script setup>
const onEdit = (status) => console.log('edit', status)
const onDetail = (status) => console.log('detail', status)
</script>
```

The status label shows "Draft" for draft, "Pending" for pending, "Approved" for approved, "Rejected" for rejected and "Paid" for paid. The draft status shows "Edit" and "Submit" buttons, the rejected status shows "View details" and "Edit" buttons, and the pending, approved and paid statuses show a "View details" button. An invalid status falls back to draft. Use submitText, editText and detailText to customize the button texts.

The exposed submit emits onSubmit only while the status is draft and the card is not disabled; the exposed edit emits onEdit only while the status is draft or rejected and the card is not disabled; calling them in other statuses emits nothing.

## Hidden Buttons and Disabled

```vue
<template>
  <see-expense-card title="Phone bill" expense-no="BX202612250006" :amount="199" status="draft" :is-show-actions="false" />
  <see-expense-card title="Phone bill" expense-no="BX202612250006" :amount="199" status="draft" is-disabled />
</template>
```

When isShowActions is false the action button area is hidden. When isDisabled is true, the action buttons are greyed out and do not emit events, clicking the card does not emit onClick, and the copy button is hidden.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | `''` | Expense title |
| `expenseNo` | `string` | `''` | Expense number; hidden when empty |
| `applicant` | `string` | `''` | Applicant; hidden when empty |
| `category` | `string` | `''` | Category; hidden when empty |
| `date` | `string` | `''` | Date text; hidden when empty |
| `amount` | `number \| string` | `0` | Expense amount. Negative values are treated as 0; non-finite values are treated as 0; shown with decimals places and thousands separators |
| `decimals` | `number \| string` | `2` | Amount decimal places. Floored and clamped to 0-4; non-finite values are treated as 2 |
| `currency` | `string` | `'¥'` | Currency symbol |
| `itemCount` | `number \| string` | `0` | Item count. Floored; negative and non-finite values are treated as 0; hidden when 0 |
| `note` | `string` | `''` | Note; hidden when empty; shows at most 2 lines with overflow truncated |
| `status` | `'draft' \| 'pending' \| 'approved' \| 'rejected' \| 'paid'` | `'draft'` | Status; invalid values fall back to draft |
| `submitText` | `string` | `''` | Custom submit button text; the built-in text is used when empty |
| `editText` | `string` | `''` | Custom edit button text; the built-in text is used when empty |
| `detailText` | `string` | `''` | Custom view details button text; the built-in text is used when empty |
| `copyText` | `string` | `''` | Custom copy button text; the built-in text is used when empty |
| `isCopyable` | `boolean` | `true` | Whether to show the copy expense number button |
| `isShowActions` | `boolean` | `true` | Whether to show action buttons (edit and submit for draft, view details and edit for rejected, view details otherwise) |
| `isDisabled` | `boolean` | `false` | Whether to disable card clicks, copying and the action buttons |
| `ariaLabel` | `string` | `''` | Accessible label; when empty it joins "Expense", expense title, expense number and status text with spaces |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onSubmit` | - | Submit button clicked in the draft status (does not emit onClick; not emitted when disabled) |
| `onEdit` | `status: ExpenseCardStatus` | Edit button clicked in the draft or rejected status (does not emit onClick; not emitted when disabled) |
| `onDetail` | `status: ExpenseCardStatus` | View details button clicked (does not emit onClick; not emitted when disabled) |
| `onCopy` | `expenseNo: string` | Emitted after the expense number is copied successfully (does not emit onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `ExpenseCardStatus` | Current status (invalid values fall back to draft) |
| `amount` | `number` | Normalized amount |
| `submit` | `() => void` | Submit (emits onSubmit only while draft and not disabled) |
| `edit` | `() => void` | Edit (emits onEdit only while draft or rejected and not disabled) |
| `copy` | `() => void` | Copy the expense number (does nothing when disabled or not copyable) |
