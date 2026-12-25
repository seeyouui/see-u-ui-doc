---
layout: doc
outline: deep
title: BookingCard
titleTemplate: SeeYouUI - BookingCard
description: SeeYouUI seeBookingCard booking card
iframeSrc: /pages/seeBookingCard/index
---

# BookingCard

Booking card: shows the booked service, subtitle, date, time slot, location, contact, number of people, booking number and status, with pending/confirmed/completed/cancelled status and cancel booking and details buttons. Commonly used for service bookings, venue reservations and in-store appointment records.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  |  Mini Program  |
| `:-------:` | `:--------:` | :--: | :------------: |
| `✅` | `✅` |  ✅  |       ✅       |

## Basic Usage

```vue
<template>
  <see-booking-card
    title="Haircut and Styling"
    subtitle="Jing'an Flagship Store"
    date-text="2026-12-26"
    time-text="14:00-15:00"
    location="100 West Nanjing Road, Jing'an, Shanghai"
    contact="Zhang San 138****0000"
    :people="2"
    booking-no="BK20261226001"
    status="confirmed"
    @onCancel="onCancel"
    @onDetail="onDetail"
    @onClick="onClick"
  />
</template>

<script setup>
const onCancel = () => console.log('cancel')
const onDetail = () => console.log('detail')
const onClick = () => console.log('click')
<\/script>
```

The date and time slot are joined with a space on one row. The subtitle, location, contact and bookingNo are hidden when empty. Tapping cancel booking emits onCancel and tapping details emits onDetail; neither emits onClick. Tapping the rest of the card emits onClick.

## Status

```vue
<template>
  <see-booking-card title="Badminton Court 3" date-text="2026-12-27" time-text="19:00-20:00" status="pending" />
  <see-booking-card title="Shoulder Massage 60 min" date-text="2026-12-20" time-text="10:00-11:00" status="completed" />
  <see-booking-card title="Dental Checkup" date-text="2026-12-18" time-text="09:30-10:00" status="cancelled" />
</template>
```

The cancel booking button is shown only in the pending or confirmed status when the card is not disabled. In the completed and cancelled states only the details button is shown. An invalid status falls back to pending. Use statusText to customize the status text.

## Hiding Buttons and Disabling

```vue
<template>
  <see-booking-card title="Haircut and Styling" status="confirmed" :is-show-cancel="false" />
  <see-booking-card title="Haircut and Styling" status="confirmed" is-disabled />
</template>
```

isShowCancel and isShowDetail hide each button separately; when both buttons are hidden the action area is not rendered. When isDisabled is true the action area is hidden and tapping the card does not emit onClick.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | `''` | Booked service name |
| `subtitle` | `string` | `''` | Subtitle (such as store or service note); hidden when empty |
| `dateText` | `string` | `''` | Booking date text |
| `timeText` | `string` | `''` | Booking time slot text; the time row is hidden when both date and time are empty |
| `location` | `string` | `''` | Location; hidden when empty |
| `contact` | `string` | `''` | Contact; hidden when empty |
| `people` | `number` | `0` | Number of people. Floored; hidden when 0 or less, or when not a finite number |
| `bookingNo` | `string` | `''` | Booking number; hidden when empty |
| `status` | `'pending' \\| 'confirmed' \\| 'completed' \\| 'cancelled'` | `'pending'` | Status; invalid values fall back to pending |
| `statusText` | `string` | `''` | Custom status text; uses the built-in text for the status when empty |
| `cancelText` | `string` | `''` | Cancel button text; uses the built-in text when empty |
| `detailText` | `string` | `''` | Details button text; uses the built-in text when empty |
| `isShowCancel` | `boolean` | `true` | Whether to show the cancel button |
| `isShowDetail` | `boolean` | `true` | Whether to show the details button |
| `isDisabled` | `boolean` | `false` | Whether to disable clicks and hide the action buttons |
| `ariaLabel` | `string` | `''` | Accessibility label; joined from the service name, status text, date and time slot with spaces when empty |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onCancel` | - | Cancel booking button clicked (does not emit onClick) |
| `onDetail` | - | Details button clicked (does not emit onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `BookingCardStatus` | Current status (invalid values fall back to pending) |
| `statusText` | `string` | Current status text |
| `canCancel` | `boolean` | Whether the cancel button is currently clickable |
