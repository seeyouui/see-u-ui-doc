---
layout: doc
outline: deep
title: GymCard
titleTemplate: SeeYouUI - GymCard
description: SeeYouUI component library seeGymCard gym card component
iframeSrc: /pages/seeGymCard/index
---

# GymCard

Gym card: shows the venue name, card/booking code (copyable), class/plan title, coach, time/validity period, remaining sessions/days and location. Supports active/booked/checkedIn/completed/expired/frozen statuses; booked shows cancel booking and check-in buttons, active shows view details and book buttons, expired shows view details and renew buttons, frozen shows view details and unfreeze buttons, and checked in or completed shows view details and review buttons. Useful for gyms, sports venue bookings and membership card lists.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  |  Mini Program  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## Basic usage

```vue
<template>
  <see-gym-card
    venue="Star Fitness (Tech Park)"
    plan="Annual membership"
    card-code="GYM2026120001"
    coach="Coach Li"
    period="2026-01-01 to 2026-12-31"
    :remaining="365"
    remaining-unit="days"
    location="3F strength area"
    status="active"
    @onBook="onBook"
    @onDetail="onDetail"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onBook = (status) => console.log('book', status)
const onDetail = (status) => console.log('detail', status)
const onCopy = (code) => console.log('copy', code)
const onClick = () => console.log('click')
</script>
```

When plan is empty the class/plan title is hidden; when cardCode is empty the card code and copy button are hidden; when both coach and location are empty the coach and location row is hidden; when both period and remaining are empty (or remaining is invalid) the time and remaining row is hidden.

remaining accepts a number or a string: a non-negative finite number or numeric string is floored and shown as "N sessions" when remainingUnit is sessions, or "N days" when it is days; an invalid remainingUnit is treated as sessions. A non-numeric string is shown as is, and an empty, negative or non-finite value is hidden.

While active, clicking view details emits onDetail and clicking book emits onBook; while booked, clicking cancel booking emits onCancel and clicking check in emits onCheckIn; while expired, clicking view details emits onDetail and clicking renew emits onRenew; while frozen, clicking view details emits onDetail and clicking unfreeze emits onUnfreeze; while checked in or completed, clicking view details emits onDetail and clicking review emits onReview. These events receive the current status, and clicking a button does not emit onClick; clicking elsewhere on the card emits onClick.

## Copy card code

Clicking the copy button copies the card/booking code with `uni.setClipboardData`, and onCopy is emitted with the card/booking code after a successful copy; clicking the copy button does not emit onClick. When isCopyable is false the copy button is hidden, and copyText customizes the copy button text. When isDisabled is true the copy button is hidden, and calling the exposed copy does not copy.

## Status

```vue
<template>
  <see-gym-card venue="Star Fitness (Tech Park)" plan="Spinning class" card-code="BK20261226008" :remaining="8" status="booked" @onCancel="onCancel" @onCheckIn="onCheckIn" />
  <see-gym-card venue="Star Fitness (Coast City)" plan="Personal training trial" card-code="BK20261225012" status="checkedIn" @onReview="onReview" @onDetail="onDetail" />
  <see-gym-card venue="Star Fitness (Coast City)" plan="Yoga group class" card-code="BK20261220003" remaining="Unlimited" status="completed" @onReview="onReview" @onDetail="onDetail" />
  <see-gym-card venue="Star Fitness (Tech Park)" plan="Quarterly membership" card-code="GYM2026090007" :remaining="0" remaining-unit="days" status="expired" @onRenew="onRenew" @onDetail="onDetail" />
  <see-gym-card venue="Star Fitness (Tech Park)" plan="Annual membership" card-code="GYM2026030015" remaining="120" remaining-unit="days" status="frozen" @onUnfreeze="onUnfreeze" @onDetail="onDetail" />
</template>

<script setup>
const onCancel = (status) => console.log('cancel', status)
const onCheckIn = (status) => console.log('checkIn', status)
const onReview = (status) => console.log('review', status)
const onDetail = (status) => console.log('detail', status)
const onRenew = (status) => console.log('renew', status)
const onUnfreeze = (status) => console.log('unfreeze', status)
</script>
```

The status tag shows Active for active, Booked for booked, Checked in for checkedIn, Completed for completed, Expired for expired and Frozen for frozen. The booked status shows "Cancel booking" and "Check in" buttons; active shows "View details" and "Book"; expired shows "View details" and "Renew"; frozen shows "View details" and "Unfreeze"; checkedIn and completed show "View details" and "Review". An invalid status falls back to active. bookText, cancelText, checkInText, renewText, unfreezeText, reviewText and detailText customize the button texts.

The exposed book emits onBook only while active and not disabled; the exposed cancel and checkIn emit onCancel and onCheckIn only while booked and not disabled; the exposed renew emits onRenew only while expired and not disabled; the exposed unfreeze emits onUnfreeze only while frozen and not disabled; the exposed review emits onReview only while checkedIn or completed and not disabled; the exposed detail emits onDetail in any status other than booked when not disabled. Otherwise calling them emits nothing.

## Hide buttons and disable

```vue
<template>
  <see-gym-card venue="Star Fitness (Tech Park)" card-code="GYM2026120001" status="active" :is-show-actions="false" />
  <see-gym-card venue="Star Fitness (Tech Park)" card-code="GYM2026120001" status="booked" is-disabled />
</template>
```

When isShowActions is false the action button area is hidden. When isDisabled is true the action buttons are grayed out and clicks emit nothing, clicking the card does not emit onClick, and the copy button is hidden.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `venue` | `string` | `''` | Venue name |
| `plan` | `string` | `''` | Class / plan title; hidden when empty |
| `cardCode` | `string` | `''` | Card / booking code; hidden when empty |
| `coach` | `string` | `''` | Coach; hidden when empty |
| `period` | `string` | `''` | Time / validity period text; hidden when empty |
| `remaining` | `number \| string` | `''` | Remaining sessions / days; a non-negative finite number or numeric string is floored and shown as "N sessions" or "N days" according to remainingUnit, a non-numeric string is shown as is, and an empty, negative or non-finite value is hidden |
| `remainingUnit` | `'sessions' \| 'days'` | `'sessions'` | Remaining unit; sessions or days, an invalid value is treated as sessions |
| `location` | `string` | `''` | Location; hidden when empty |
| `status` | `'active' \| 'booked' \| 'checkedIn' \| 'completed' \| 'expired' \| 'frozen'` | `'active'` | Status; an invalid value falls back to active |
| `bookText` | `string` | `''` | Custom book button text; uses the built-in text when empty |
| `cancelText` | `string` | `''` | Custom cancel booking button text; uses the built-in text when empty |
| `checkInText` | `string` | `''` | Custom check-in button text; uses the built-in text when empty |
| `renewText` | `string` | `''` | Custom renew button text; uses the built-in text when empty |
| `unfreezeText` | `string` | `''` | Custom unfreeze button text; uses the built-in text when empty |
| `reviewText` | `string` | `''` | Custom review button text; uses the built-in text when empty |
| `detailText` | `string` | `''` | Custom view details button text; uses the built-in text when empty |
| `copyText` | `string` | `''` | Custom copy button text; uses the built-in text when empty |
| `isCopyable` | `boolean` | `true` | Whether to show the copy card code button |
| `isShowActions` | `boolean` | `true` | Whether to show action buttons (cancel booking and check-in while booked, view details and book while active, view details and renew while expired, view details and unfreeze while frozen, view details and review while checked in or completed) |
| `isDisabled` | `boolean` | `false` | Whether to disable clicks, copy and action buttons |
| `ariaLabel` | `string` | `''` | Accessibility label; when empty it joins "Gym card", venue name, card code and status text with spaces |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onBook` | `status: GymCardStatus` | Book button clicked while active (does not emit onClick; not emitted when disabled) |
| `onCancel` | `status: GymCardStatus` | Cancel booking button clicked while booked (does not emit onClick; not emitted when disabled) |
| `onCheckIn` | `status: GymCardStatus` | Check-in button clicked while booked (does not emit onClick; not emitted when disabled) |
| `onRenew` | `status: GymCardStatus` | Renew button clicked while expired (does not emit onClick; not emitted when disabled) |
| `onUnfreeze` | `status: GymCardStatus` | Unfreeze button clicked while frozen (does not emit onClick; not emitted when disabled) |
| `onReview` | `status: GymCardStatus` | Review button clicked while checked in or completed (does not emit onClick; not emitted when disabled) |
| `onDetail` | `status: GymCardStatus` | View details button clicked in any status other than booked (does not emit onClick; not emitted when disabled) |
| `onCopy` | `cardCode: string` | Emitted after the card/booking code is copied successfully (does not emit onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `GymCardStatus` | Current status (an invalid value falls back to active) |
| `book` | `() => void` | Book (emits onBook only while active and not disabled) |
| `cancel` | `() => void` | Cancel booking (emits onCancel only while booked and not disabled) |
| `checkIn` | `() => void` | Check in (emits onCheckIn only while booked and not disabled) |
| `renew` | `() => void` | Renew (emits onRenew only while expired and not disabled) |
| `unfreeze` | `() => void` | Unfreeze (emits onUnfreeze only while frozen and not disabled) |
| `review` | `() => void` | Review (emits onReview only while checkedIn or completed and not disabled) |
| `detail` | `() => void` | View details (emits onDetail in any status other than booked when not disabled) |
| `copy` | `() => void` | Copy the card/booking code (does nothing when disabled or not copyable) |
