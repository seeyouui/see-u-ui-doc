---
layout: doc
outline: deep
title: WarrantyCard
titleTemplate: SeeYouUI - WarrantyCard
description: SeeYouUI component library seeWarrantyCard warranty card component
iframeSrc: /pages/seeWarrantyCard/index
---

# WarrantyCard

Warranty card: shows the product image, name, warranty number (copyable), warranty start and end dates, remaining days, warranty progress and coverage. Supports active/expiring/expired/claimed statuses and an action button. Useful for after-sales service, electronic warranty cards and extended warranty lists.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  | Mini Program |
| `:-------:` | `:--------:` | :--: | :----------: |
| `✅` | `✅` |  ✅  |      ✅      |

## Basic Usage

```vue
<template>
  <see-warranty-card
    name="See Smart Watch S2"
    warranty-no="WR202612250001"
    start-date="2026-01-01"
    end-date="2027-12-31"
    :remaining-days="371"
    :total-days="730"
    coverage="Full unit warranty, free repair for non-human damage"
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

When image is empty the product image is hidden; when warrantyNo is empty the warranty number and copy button are hidden; when coverage is empty the coverage is hidden. When both startDate and endDate are empty the date row is hidden.

Clicking the action button emits onAction with the current status (an invalid status falls back to active) and does not emit onClick; clicking the rest of the card emits onClick.

## Copying the Warranty Number

Clicking the copy button copies the warranty number with `uni.setClipboardData` and emits onCopy with the warranty number after a successful copy; clicking the copy button does not emit onClick. When isCopyable is false the copy button is hidden, and copyText customizes the copy button text. When isDisabled is true the copy button is hidden, and calling the exposed copy does not copy.

## Number and Progress Rules

- remainingDays and totalDays are converted to numbers, then floored and clamped to be no less than 0; values that cannot be converted to a finite number (such as NaN or Infinity) are treated as 0.
- When totalDays is greater than 0 and remainingDays is greater than totalDays, remainingDays is treated as totalDays; when totalDays is 0, remainingDays is not capped.
- The progress bar shows the used share: `(total days - remaining days) / total days`, rounded to an integer percentage from 0 to 100.
- When totalDays is 0 after normalization, the progress bar and remaining days are hidden.

## Status

```vue
<template>
  <see-warranty-card name="See Earbuds" warranty-no="WR202612250002" end-date="2027-01-10" :remaining-days="16" :total-days="365" status="expiring" />
  <see-warranty-card name="See Tablet" warranty-no="WR202512250003" end-date="2026-06-01" :remaining-days="0" :total-days="365" status="expired" />
  <see-warranty-card name="See Laptop" warranty-no="WR202612250004" end-date="2028-03-01" :remaining-days="430" :total-days="730" status="claimed" />
</template>
```

The status label shows "Active" for active, "Expiring soon" for expiring, "Expired" for expired and "In service" for claimed. The action button text is "Request service" for active, "Renew" for expiring, "Buy again" for expired and "View progress" for claimed. An invalid status falls back to active. Use buttonText to customize the button text.

## Hidden Button and Disabled

```vue
<template>
  <see-warranty-card name="See Speaker" :remaining-days="100" :total-days="365" :is-show-button="false" />
  <see-warranty-card name="See Speaker" warranty-no="WR202612250005" :remaining-days="100" :total-days="365" is-disabled />
</template>
```

When isDisabled is true, the action button is greyed out and does not emit onAction, clicking the card does not emit onClick, and the copy button is hidden.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | `''` | Product name |
| `image` | `string` | `''` | Product image URL; hidden when empty |
| `warrantyNo` | `string` | `''` | Warranty number; hidden when empty |
| `startDate` | `string` | `''` | Warranty start date text |
| `endDate` | `string` | `''` | Warranty end date text |
| `remainingDays` | `number \| string` | `0` | Remaining days. Floored and clamped to be no less than 0; non-finite values are treated as 0; capped at totalDays when totalDays is greater than 0 |
| `totalDays` | `number \| string` | `0` | Total warranty days. Floored and clamped to be no less than 0; non-finite values are treated as 0; the progress bar is hidden when 0 |
| `coverage` | `string` | `''` | Coverage description; hidden when empty |
| `status` | `'active' \| 'expiring' \| 'expired' \| 'claimed'` | `'active'` | Status; invalid values fall back to active |
| `buttonText` | `string` | `''` | Custom button text; the built-in text for the status is used when empty |
| `copyText` | `string` | `''` | Custom copy button text; the built-in text is used when empty |
| `isCopyable` | `boolean` | `true` | Whether to show the copy warranty number button |
| `isShowButton` | `boolean` | `true` | Whether to show the action button |
| `isDisabled` | `boolean` | `false` | Whether to disable card clicks, copying and the action button |
| `ariaLabel` | `string` | `''` | Accessible label; when empty it joins "Warranty", product name, warranty number and status text with spaces |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onAction` | `status: WarrantyCardStatus` | Action button clicked (does not emit onClick; not emitted when disabled) |
| `onCopy` | `warrantyNo: string` | Emitted after the warranty number is copied successfully (does not emit onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `WarrantyCardStatus` | Current status (invalid values fall back to active) |
| `remainingDays` | `number` | Normalized remaining days |
| `percent` | `number` | Used progress percentage (integer from 0 to 100) |
| `copy` | `() => void` | Copy the warranty number (does nothing when disabled or not copyable) |
