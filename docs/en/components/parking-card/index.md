---
layout: doc
outline: deep
title: ParkingCard
titleTemplate: SeeYouUI - ParkingCard
description: SeeYouUI component library seeParkingCard parking card component
iframeSrc: /pages/seeParkingCard/index
---

# ParkingCard

Parking card: shows the plate number, parking lot name, entry time, parking duration and fee, supports parking/unpaid/paid/finished statuses and an action button, commonly used for parking payment, parking records and exit vouchers.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  |  Mini Program  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## Basic Usage

```vue
<template>
  <see-parking-card
    plate="粤B·12345"
    lot-name="万象城停车场"
    entry-time="2026-12-25 10:30"
    :duration="95"
    :fee="12"
    status="unpaid"
    @onAction="onAction"
    @onClick="onClick"
  />
</template>

<script setup>
const onAction = (status) => console.log('action', status)
const onClick = () => console.log('click')
</script>
```

When lotName or entryTime is empty, the lot name or the entry time row is hidden. duration is the parking duration in minutes: less than 1 hour is shown as "N min", whole hours as "N h", otherwise as "N h M min".

Clicking the action button emits onAction with the current status (an invalid status falls back to parking) and does not emit onClick; clicking the rest of the card emits onClick.

## Value Rules

- duration is floored and clamped to 0 or more; a value that is not a finite number (such as NaN or Infinity) is treated as 0.
- fee is clamped to 0 or more; a value that is not a finite number is treated as 0, and it is formatted with the number of decimal places given by decimals.
- decimals is floored and clamped between 0 and 4; a value that is not a finite number is treated as 2.

## Status

```vue
<template>
  <see-parking-card plate="粤B·12345" lot-name="万象城停车场" :duration="95" :fee="12" />
  <see-parking-card plate="沪A·88888" lot-name="虹桥天地停车场" :duration="60" :fee="8" status="paid" />
  <see-parking-card plate="京N·66666" lot-name="国贸商城停车场" :duration="45" :fee="0" status="finished" />
</template>
```

The status tag and action button text follow the status: parking shows "Parking"/"View", unpaid shows "Unpaid"/"Pay", paid shows "Paid"/"Paid", and finished shows "Exited"/"Exited". In the paid and finished statuses the button is greyed out and clicking it does not emit onAction. An invalid status falls back to parking. Use buttonText to customize the button text.

## Hidden Button and Disabled

```vue
<template>
  <see-parking-card plate="粤B·12345" :duration="30" :fee="5" :is-show-button="false" />
  <see-parking-card plate="浙A·10086" :duration="30" :fee="5" status="unpaid" is-disabled />
</template>
```

When isDisabled is true, the action button is greyed out and clicking it does not emit onAction, and clicking the card does not emit onClick.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `plate` | `string` | `''` | Plate number |
| `lotName` | `string` | `''` | Parking lot name; hidden when empty |
| `entryTime` | `string` | `''` | Entry time text; hidden when empty |
| `duration` | `number` | `0` | Parking duration in minutes. Floored and clamped to 0 or more; a value that is not a finite number is treated as 0 |
| `fee` | `number \| string` | `0` | Parking fee. Clamped to 0 or more; a value that is not a finite number is treated as 0 |
| `decimals` | `number` | `2` | Decimal places of the fee. Floored and clamped between 0 and 4; a value that is not a finite number is treated as 2 |
| `currency` | `string` | `'¥'` | Currency symbol |
| `status` | `'parking' \| 'unpaid' \| 'paid' \| 'finished'` | `'parking'` | Status; invalid values fall back to parking |
| `buttonText` | `string` | `''` | Custom button text; uses the built-in text for the status when empty |
| `isShowButton` | `boolean` | `true` | Whether to show the action button |
| `isDisabled` | `boolean` | `false` | Whether to disable clicks and the action button |
| `ariaLabel` | `string` | `''` | Accessibility label; joined from the parking label, plate, lot name and status text with spaces when empty |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onAction` | `status: ParkingCardStatus` | Action button clicked (does not emit onClick; not emitted when paid, finished or disabled) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `ParkingCardStatus` | Current status (invalid values fall back to parking) |
| `duration` | `number` | Parking duration in minutes (floored, 0 or more) |
| `fee` | `string` | Formatted fee (without the currency symbol) |
