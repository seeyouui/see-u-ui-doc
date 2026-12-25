---
layout: doc
outline: deep
title: HotelCard
titleTemplate: SeeYouUI - HotelCard
description: SeeYouUI component library seeHotelCard hotel card component
iframeSrc: /pages/seeHotelCard/index
---

# HotelCard

Hotel card: shows the hotel image, name, rating, room type, address, check-in/check-out dates, nights, rooms, guests and total price, supports pending/confirmed/checkedIn/completed/cancelled statuses and an action button, commonly used for hotel orders, itinerary lists and booking records.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  |  Mini Program  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## Basic Usage

```vue
<template>
  <see-hotel-card
    name="See 酒店 静安店"
    :rating="4.8"
    room-type="豪华大床房 · 含双早"
    address="上海市静安区南京西路 100 号"
    check-in="12-25 周五"
    check-out="12-27 周日"
    :nights="2"
    :rooms="1"
    :guests="2"
    :price="1360"
    @onAction="onAction"
    @onClick="onClick"
  />
</template>

<script setup>
const onAction = (status) => console.log('action', status)
const onClick = () => console.log('click')
</script>
```

The hotel image is hidden when image is empty; the room type and address are hidden when roomType or address is empty. When both rooms and guests normalize to 0, the rooms and guests row is hidden; otherwise only the items greater than 0 are shown.

Clicking the action button emits onAction with the current status (an invalid status falls back to confirmed) and does not emit onClick; clicking the rest of the card emits onClick.

## Value Rules

- rating is clamped between 0 and 5; a value that is not a finite number (such as NaN or Infinity) is treated as 0. The rating is shown when greater than 0, with 1 decimal place, for example 4 is shown as 4.0.
- nights, rooms and guests are converted to numbers, then floored and clamped to 0 or more; a value that is not a finite number is treated as 0.
- price is clamped to 0 or more; a value that is not a finite number is treated as 0, and it is formatted with the number of decimal places given by decimals.
- decimals is floored and clamped between 0 and 4; a value that is not a finite number is treated as 2.

## Status

```vue
<template>
  <see-hotel-card name="See 民宿" check-in="12-30 周三" check-out="12-31 周四" :price="399" status="pending" />
  <see-hotel-card name="See 度假酒店" check-in="12-24 周四" check-out="12-26 周六" :nights="2" :price="1880" status="checkedIn" />
  <see-hotel-card name="See 商务酒店" check-in="12-10 周四" check-out="12-11 周五" :price="520" status="completed" />
  <see-hotel-card name="See 精品酒店" check-in="12-01 周二" check-out="12-02 周三" :price="680" status="cancelled" />
</template>
```

The status tag follows the status: pending shows "Pending", confirmed shows "Confirmed", checkedIn shows "Checked in", completed shows "Completed", and cancelled shows "Cancelled". The action button text is "Pay" for pending, "View order" for confirmed and checkedIn, "Book again" for completed, and "Cancelled" for cancelled. In the cancelled status the check-in/check-out dates and the total price are struck through, the button is greyed out and clicking it does not emit onAction. An invalid status falls back to confirmed. Use buttonText to customize the button text.

## Hidden Button and Disabled

```vue
<template>
  <see-hotel-card name="See 酒店" :price="300" :is-show-button="false" />
  <see-hotel-card name="See 酒店" :price="300" status="pending" is-disabled />
</template>
```

When isDisabled is true, the action button is greyed out and clicking it does not emit onAction, and clicking the card does not emit onClick.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | `''` | Hotel name |
| `image` | `string` | `''` | Hotel image URL; hidden when empty |
| `rating` | `number \| string` | `0` | Rating. Clamped between 0 and 5; a value that is not a finite number is treated as 0; hidden when 0 |
| `roomType` | `string` | `''` | Room type; hidden when empty |
| `address` | `string` | `''` | Hotel address; hidden when empty |
| `checkIn` | `string` | `''` | Check-in date text |
| `checkOut` | `string` | `''` | Check-out date text |
| `nights` | `number \| string` | `1` | Number of nights. Floored and clamped to 0 or more; a value that is not a finite number is treated as 0 |
| `rooms` | `number \| string` | `1` | Number of rooms. Floored and clamped to 0 or more; a value that is not a finite number is treated as 0; hidden when 0 |
| `guests` | `number \| string` | `0` | Number of guests. Floored and clamped to 0 or more; a value that is not a finite number is treated as 0; hidden when 0 |
| `price` | `number \| string` | `0` | Total price. Clamped to 0 or more; a value that is not a finite number is treated as 0 |
| `decimals` | `number` | `2` | Decimal places of the price. Floored and clamped between 0 and 4; a value that is not a finite number is treated as 2 |
| `currency` | `string` | `'¥'` | Currency symbol |
| `status` | `'pending' \| 'confirmed' \| 'checkedIn' \| 'completed' \| 'cancelled'` | `'confirmed'` | Status; invalid values fall back to confirmed |
| `buttonText` | `string` | `''` | Custom button text; uses the built-in text for the status when empty |
| `isShowButton` | `boolean` | `true` | Whether to show the action button |
| `isDisabled` | `boolean` | `false` | Whether to disable clicks and the action button |
| `ariaLabel` | `string` | `''` | Accessibility label; joined from the hotel label, hotel name, check-in date, check-out date and status text with spaces when empty |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onAction` | `status: HotelCardStatus` | Action button clicked (does not emit onClick; not emitted when cancelled or disabled) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `HotelCardStatus` | Current status (invalid values fall back to confirmed) |
| `nights` | `number` | Normalized number of nights |
| `price` | `string` | Formatted total price (without the currency symbol) |
| `rating` | `number` | Normalized rating (0-5) |
