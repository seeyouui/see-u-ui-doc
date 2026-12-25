---
layout: doc
outline: deep
title: RentCard
titleTemplate: SeeYouUI - RentCard
description: SeeYouUI component library seeRentCard rent card component
iframeSrc: /pages/seeRentCard/index
---

# RentCard

Rent card: shows the property/unit title, contract number (copyable), landlord/agent, monthly rent and currency, lease period, next due date and address. Supports active/dueSoon/overdue/renewing/ended statuses; due soon and overdue show view details and pay rent buttons, active and renewing show view details and renew buttons, and ended shows a view details button. Useful for apartment, property rental and lease lists.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  |  Mini Program  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## Basic usage

```vue
<template>
  <see-rent-card
    title="Sunshine Garden Building 3, 1202"
    contract-no="HT2026120001"
    landlord="Mr. Wang"
    :rent="6800"
    period="2026-01-01 to 2026-12-31"
    due-date="2027-01-01"
    address="88 South Tech Park Road"
    status="active"
    @onRenew="onRenew"
    @onDetail="onDetail"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onRenew = (status) => console.log('renew', status)
const onDetail = (status) => console.log('detail', status)
const onCopy = (code) => console.log('copy', code)
const onClick = () => console.log('click')
</script>
```

When contractNo is empty the contract number and copy button are hidden; when both landlord and address are empty the landlord and address row is hidden; when both period and dueDate are empty the lease period and next due row is hidden.

rent accepts a number or a numeric string: it keeps decimals decimal places, a negative value is treated as 0, and a non-finite value is treated as 0. decimals is floored and clamped to 0-4, and a non-finite value is treated as 2. currency defaults to ¥ and is hidden when empty.

While active or renewing, clicking view details emits onDetail and clicking renew emits onRenew; while due soon or overdue, clicking view details emits onDetail and clicking pay rent emits onPay; while ended, clicking view details emits onDetail. These events receive the current status, and clicking a button does not emit onClick; clicking elsewhere on the card emits onClick.

## Copy contract number

Clicking the copy button copies the contract number with `uni.setClipboardData`, and onCopy is emitted with the contract number after a successful copy; clicking the copy button does not emit onClick. When isCopyable is false the copy button is hidden, and copyText customizes the copy button text. When isDisabled is true the copy button is hidden, and calling the exposed copy does not copy.

## Status

```vue
<template>
  <see-rent-card title="Sunshine Garden Building 3, 1202" contract-no="HT2026120001" :rent="6800" due-date="2026-12-28" status="dueSoon" @onPay="onPay" @onDetail="onDetail" />
  <see-rent-card title="Coast City Apartment Building 8, 602" contract-no="HT2026110088" rent="5200.5" due-date="2026-12-01" status="overdue" @onPay="onPay" @onDetail="onDetail" />
  <see-rent-card title="Sunshine Garden Building 3, 1202" contract-no="HT2026120001" :rent="6800" status="renewing" @onRenew="onRenew" @onDetail="onDetail" />
  <see-rent-card title="Qianhai Apartment Building 2, 301" contract-no="HT2025010012" :rent="4500" status="ended" @onDetail="onDetail" />
</template>

<script setup>
const onPay = (status) => console.log('pay', status)
const onRenew = (status) => console.log('renew', status)
const onDetail = (status) => console.log('detail', status)
</script>
```

The status tag shows Active for active, Due soon for dueSoon, Overdue for overdue, Renewing for renewing and Ended for ended. The dueSoon and overdue statuses show "View details" and "Pay rent" buttons; active and renewing show "View details" and "Renew"; ended shows "View details". An invalid status falls back to active. payText, renewText and detailText customize the button texts.

The exposed pay emits onPay only while dueSoon or overdue and not disabled; the exposed renew emits onRenew only while active or renewing and not disabled; the exposed detail emits onDetail when not disabled. Calling them while disabled emits nothing.

## Hide buttons and disable

```vue
<template>
  <see-rent-card title="Sunshine Garden Building 3, 1202" contract-no="HT2026120001" status="active" :is-show-actions="false" />
  <see-rent-card title="Sunshine Garden Building 3, 1202" contract-no="HT2026120001" status="dueSoon" is-disabled />
</template>
```

When isShowActions is false the action button area is hidden. When isDisabled is true the action buttons are grayed out and clicks emit nothing, clicking the card does not emit onClick, and the copy button is hidden.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | `''` | Property / unit title |
| `contractNo` | `string` | `''` | Contract number; hidden when empty |
| `landlord` | `string` | `''` | Landlord / agent; hidden when empty |
| `rent` | `number \| string` | `0` | Monthly rent; keeps decimals decimal places, a negative value is treated as 0, and a non-finite value is treated as 0 |
| `decimals` | `number \| string` | `2` | Decimal places; floored and clamped to 0-4, a non-finite value is treated as 2 |
| `currency` | `string` | `'¥'` | Currency symbol; hidden when empty |
| `period` | `string` | `''` | Lease period text; hidden when empty |
| `dueDate` | `string` | `''` | Next due date text; hidden when empty |
| `address` | `string` | `''` | Address; hidden when empty |
| `status` | `'active' \| 'dueSoon' \| 'overdue' \| 'renewing' \| 'ended'` | `'active'` | Status; an invalid value falls back to active |
| `payText` | `string` | `''` | Custom pay rent button text; uses the built-in text when empty |
| `renewText` | `string` | `''` | Custom renew button text; uses the built-in text when empty |
| `detailText` | `string` | `''` | Custom view details button text; uses the built-in text when empty |
| `copyText` | `string` | `''` | Custom copy button text; uses the built-in text when empty |
| `isCopyable` | `boolean` | `true` | Whether to show the copy contract number button |
| `isShowActions` | `boolean` | `true` | Whether to show action buttons (view details and pay rent while due soon or overdue, view details and renew while active or renewing, view details while ended) |
| `isDisabled` | `boolean` | `false` | Whether to disable clicks, copy and action buttons |
| `ariaLabel` | `string` | `''` | Accessibility label; when empty it joins "Rent card", title, contract number and status text with spaces |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onPay` | `status: RentCardStatus` | Pay rent button clicked while due soon or overdue (does not emit onClick; not emitted when disabled) |
| `onRenew` | `status: RentCardStatus` | Renew button clicked while active or renewing (does not emit onClick; not emitted when disabled) |
| `onDetail` | `status: RentCardStatus` | View details button clicked (does not emit onClick; not emitted when disabled) |
| `onCopy` | `contractNo: string` | Emitted after the contract number is copied successfully (does not emit onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `RentCardStatus` | Current status (an invalid value falls back to active) |
| `rent` | `number` | Normalized monthly rent |
| `rentText` | `string` | Formatted monthly rent text (without the currency symbol) |
| `pay` | `() => void` | Pay rent (emits onPay only while dueSoon or overdue and not disabled) |
| `renew` | `() => void` | Renew (emits onRenew only while active or renewing and not disabled) |
| `detail` | `() => void` | View details (emits onDetail when not disabled) |
| `copy` | `() => void` | Copy the contract number (does nothing when disabled or not copyable) |
