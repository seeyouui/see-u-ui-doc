---
layout: doc
outline: deep
title: ContractCard
titleTemplate: SeeYouUI - ContractCard
description: SeeYouUI component library seeContractCard contract card component
iframeSrc: /pages/seeContractCard/index
---

# ContractCard

Contract card: shows the contract name, contract number (copyable), party, contract start and end dates, contract amount and signing progress. Supports draft/pending/active/expired/terminated statuses and an action button. Useful for electronic contracts, signing management and SaaS contract lists.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  | Mini Program |
| `:-------:` | `:--------:` | :--: | :----------: |
| `✅` | `✅` |  ✅  |      ✅      |

## Basic Usage

```vue
<template>
  <see-contract-card
    name="Software service contract"
    contract-no="HT202612250001"
    party="Shanghai Example Tech Co., Ltd."
    start-date="2026-01-01"
    end-date="2026-12-31"
    :amount="12800"
    status="active"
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

When contractNo is empty the contract number and copy button are hidden; when party is empty the party is hidden. When both startDate and endDate are empty the term is hidden; when only one is set the other side is left blank, shown as "start ~ end". The amount is hidden when the normalized amount is 0; when currency is an empty string only the amount number is shown. When the party, term and amount are all hidden, the info block is hidden.

Clicking the action button emits onAction with the current status (an invalid status falls back to draft) and does not emit onClick; clicking the rest of the card emits onClick.

## Copying the Contract Number

Clicking the copy button copies the contract number with `uni.setClipboardData` and emits onCopy with the contract number after a successful copy; clicking the copy button does not emit onClick. When isCopyable is false the copy button is hidden, and copyText customizes the copy button text. When isDisabled is true the copy button is hidden, and calling the exposed copy does not copy.

## Amount and Signing Progress Rules

- amount is converted to a number; negative values are treated as 0, and values that cannot be converted to a finite number (such as NaN or Infinity) are treated as 0.
- decimals is converted to a number, then floored and clamped to the range 0-4; values that cannot be converted to a finite number are treated as 2. The amount is rounded to decimals decimal places.
- signProgress is converted to a number, then floored and clamped to the range 0-100; values that cannot be converted to a finite number are treated as 0.
- The signing progress bar and "Signed N%" are shown only when status is pending.

## Status

```vue
<template>
  <see-contract-card name="Purchase framework agreement" contract-no="HT202612250002" :amount="5600.5" />
  <see-contract-card name="House lease contract" contract-no="HT202612250003" :amount="36000" :sign-progress="50" status="pending" />
  <see-contract-card name="Equipment maintenance contract" contract-no="HT202512250004" :amount="9800" status="expired" />
  <see-contract-card name="Advertising contract" contract-no="HT202512250005" :amount="20000" status="terminated" />
</template>
```

The status label shows "Draft" for draft, "Pending signature" for pending, "Active" for active, "Expired" for expired and "Terminated" for terminated. The action button text is "Continue editing" for draft, "Sign" for pending, "View contract" for active, "Renew" for expired and "View details" for terminated. An invalid status falls back to draft. Use buttonText to customize the button text.

## Hidden Button and Disabled

```vue
<template>
  <see-contract-card name="Non-disclosure agreement" contract-no="HT202612250006" status="active" :is-show-button="false" />
  <see-contract-card name="Non-disclosure agreement" contract-no="HT202612250006" status="active" is-disabled />
</template>
```

When isDisabled is true, the action button is greyed out and does not emit onAction, clicking the card does not emit onClick, and the copy button is hidden.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | `''` | Contract name |
| `contractNo` | `string` | `''` | Contract number; hidden when empty |
| `party` | `string` | `''` | Contracting party; hidden when empty |
| `startDate` | `string` | `''` | Contract start date text |
| `endDate` | `string` | `''` | Contract end date text |
| `amount` | `number \| string` | `0` | Contract amount. Negative values are treated as 0; non-finite values are treated as 0; hidden when 0 after normalization |
| `decimals` | `number \| string` | `2` | Amount decimal places. Floored and clamped to 0-4; non-finite values are treated as 2 |
| `currency` | `string` | `'¥'` | Currency symbol |
| `signProgress` | `number \| string` | `0` | Signing progress. Floored and clamped to 0-100; non-finite values are treated as 0; shown only for the pending status |
| `status` | `'draft' \| 'pending' \| 'active' \| 'expired' \| 'terminated'` | `'draft'` | Status; invalid values fall back to draft |
| `buttonText` | `string` | `''` | Custom button text; the built-in text for the status is used when empty |
| `copyText` | `string` | `''` | Custom copy button text; the built-in text is used when empty |
| `isCopyable` | `boolean` | `true` | Whether to show the copy contract number button |
| `isShowButton` | `boolean` | `true` | Whether to show the action button |
| `isDisabled` | `boolean` | `false` | Whether to disable card clicks, copying and the action button |
| `ariaLabel` | `string` | `''` | Accessible label; when empty it joins "Contract", contract name, contract number and status text with spaces |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onAction` | `status: ContractCardStatus` | Action button clicked (does not emit onClick; not emitted when disabled) |
| `onCopy` | `contractNo: string` | Emitted after the contract number is copied successfully (does not emit onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `ContractCardStatus` | Current status (invalid values fall back to draft) |
| `amount` | `number` | Normalized contract amount |
| `signProgress` | `number` | Normalized signing progress (integer from 0 to 100) |
| `copy` | `() => void` | Copy the contract number (does nothing when disabled or not copyable) |
