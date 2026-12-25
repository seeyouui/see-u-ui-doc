---
layout: doc
outline: deep
title: InsuranceCard
titleTemplate: SeeYouUI - InsuranceCard
description: SeeYouUI component library seeInsuranceCard insurance policy card component
iframeSrc: /pages/seeInsuranceCard/index
---

# InsuranceCard

Insurance policy card: shows the policy name, policy number (copyable), insured person, coverage period, coverage amount, premium and remaining coverage days. Supports pending/active/expired/surrendered statuses and an action button. Useful for insurance orders, policy lists and claim entries.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  | Mini Program |
| `:-------:` | `:--------:` | :--: | :----------: |
| `✅` | `✅` |  ✅  |      ✅      |

## Basic Usage

```vue
<template>
  <see-insurance-card
    policy-name="Comprehensive accident insurance"
    policy-no="P202612250001"
    insured="Zhang San"
    start-date="2026-01-01"
    end-date="2026-12-31"
    :coverage="500000"
    :premium="128"
    :days-left="30"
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

When policyNo is empty the policy number and copy button are hidden; when insured is empty the insured person is hidden. When both startDate and endDate are empty the coverage period is hidden; when only one is set the other side is left blank, shown as "start ~ end". When both the insured person and the coverage period are hidden, the info block is hidden. The coverage amount or premium is hidden when its normalized value is 0; when both are hidden, the amount block is hidden. When currency is an empty string only the amount numbers are shown.

Clicking the action button emits onAction with the current status (an invalid status falls back to pending) and does not emit onClick; clicking the rest of the card emits onClick.

## Copying the Policy Number

Clicking the copy button copies the policy number with `uni.setClipboardData` and emits onCopy with the policy number after a successful copy; clicking the copy button does not emit onClick. When isCopyable is false the copy button is hidden, and copyText customizes the copy button text. When isDisabled is true the copy button is hidden, and calling the exposed copy does not copy.

## Amount and Remaining Days Rules

- coverage and premium are converted to numbers; negative values are treated as 0, and values that cannot be converted to a finite number (such as NaN or Infinity) are treated as 0.
- decimals is converted to a number, then floored and clamped to the range 0-4; values that cannot be converted to a finite number are treated as 2. The coverage amount and premium are rounded to decimals decimal places.
- daysLeft is converted to a number and then floored; negative values, values that cannot be converted to a finite number, and an omitted value are treated as unset (the exposed daysLeft is -1).
- The remaining days text "N days left" is shown only when status is active and daysLeft is set; 0 is also shown as "0 days left".

## Status

```vue
<template>
  <see-insurance-card policy-name="Million medical insurance" policy-no="P202612250002" insured="Li Si" :coverage="1000000" :premium="368" status="pending" />
  <see-insurance-card policy-name="Home insurance" policy-no="P202512250003" insured="Wang Wu" :coverage="200000" :premium="99.5" status="expired" />
  <see-insurance-card policy-name="Travel insurance" policy-no="P202512250004" insured="Zhao Liu" :premium="39" status="surrendered" />
</template>
```

The status label shows "Pending" for pending, "Active" for active, "Expired" for expired and "Surrendered" for surrendered. The action button text is "View policy" for pending, "File a claim" for active, "Renew" for expired and "View details" for surrendered. An invalid status falls back to pending. Use buttonText to customize the button text.

## Hidden Button and Disabled

```vue
<template>
  <see-insurance-card policy-name="Car insurance" policy-no="P202612250005" :coverage="2000000" :days-left="120" status="active" :is-show-button="false" />
  <see-insurance-card policy-name="Car insurance" policy-no="P202612250005" :coverage="2000000" :days-left="120" status="active" is-disabled />
</template>
```

When isShowButton is false and the remaining days are not shown, the footer is hidden. When isDisabled is true, the action button is greyed out and does not emit onAction, clicking the card does not emit onClick, and the copy button is hidden.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `policyName` | `string` | `''` | Policy name |
| `policyNo` | `string` | `''` | Policy number; hidden when empty |
| `insured` | `string` | `''` | Insured person; hidden when empty |
| `startDate` | `string` | `''` | Coverage start date text |
| `endDate` | `string` | `''` | Coverage end date text |
| `coverage` | `number \| string` | `0` | Coverage amount. Negative values are treated as 0; non-finite values are treated as 0; hidden when 0 after normalization |
| `premium` | `number \| string` | `0` | Premium. Negative values are treated as 0; non-finite values are treated as 0; hidden when 0 after normalization |
| `decimals` | `number \| string` | `2` | Amount decimal places. Floored and clamped to 0-4; non-finite values are treated as 2 |
| `currency` | `string` | `'¥'` | Currency symbol |
| `daysLeft` | `number \| string` | `-1` | Remaining coverage days. Floored; negative or non-finite values are treated as unset; shown only for the active status when set |
| `status` | `'pending' \| 'active' \| 'expired' \| 'surrendered'` | `'pending'` | Status; invalid values fall back to pending |
| `buttonText` | `string` | `''` | Custom button text; the built-in text for the status is used when empty |
| `copyText` | `string` | `''` | Custom copy button text; the built-in text is used when empty |
| `isCopyable` | `boolean` | `true` | Whether to show the copy policy number button |
| `isShowButton` | `boolean` | `true` | Whether to show the action button |
| `isDisabled` | `boolean` | `false` | Whether to disable card clicks, copying and the action button |
| `ariaLabel` | `string` | `''` | Accessible label; when empty it joins "Policy", policy name, policy number and status text with spaces |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onAction` | `status: InsuranceCardStatus` | Action button clicked (does not emit onClick; not emitted when disabled) |
| `onCopy` | `policyNo: string` | Emitted after the policy number is copied successfully (does not emit onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `InsuranceCardStatus` | Current status (invalid values fall back to pending) |
| `coverage` | `number` | Normalized coverage amount |
| `premium` | `number` | Normalized premium |
| `daysLeft` | `number` | Normalized remaining coverage days (-1 when unset) |
| `copy` | `() => void` | Copy the policy number (does nothing when disabled or not copyable) |
