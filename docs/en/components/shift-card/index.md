---
layout: doc
outline: deep
title: ShiftCard
titleTemplate: SeeYouUI - ShiftCard
description: SeeYouUI component library seeShiftCard shift card component
iframeSrc: /pages/seeShiftCard/index
---

# ShiftCard

Shift card: shows the shift title/name, shift code (copyable), date and weekday, start/end time and duration, location/post, assignee and handoff note. Supports upcoming/onDuty/completed/swapped/off statuses; the upcoming status shows request change and swap buttons, the onDuty status shows handoff and check in buttons, and the completed, swapped and off statuses show a view details button. Useful for enterprise scheduling, retail and hospitality rosters, hospital nurse schedules and shift handoffs.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  | Mini Program |
| `:-------:` | `:--------:` | :--: | :----------: |
| `✅` | `✅` |  ✅  |      ✅      |

## Basic Usage

```vue
<template>
  <see-shift-card
    title="Morning shift"
    shift-code="SH20261228001"
    date="2026-12-28"
    weekday="Mon"
    start-time="08:00"
    end-time="16:00"
    duration="8 hours"
    location="1F front desk"
    assignee="Zhang San"
    status="upcoming"
    @onSwap="onSwap"
    @onRequestChange="onRequestChange"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onSwap = (status) => console.log('swap', status)
const onRequestChange = (status) => console.log('requestChange', status)
const onCopy = (code) => console.log('copy', code)
const onClick = () => console.log('click')
</script>
```

When shiftCode is empty the shift code and copy button are hidden; when both date and weekday are empty the date row is hidden, and when only one is passed only that value is shown; when startTime, endTime and duration are all empty the time area is hidden, and when only some are passed a missing start or end time shows as -; when location, assignee or note is empty the corresponding content is hidden, and note shows at most 2 lines with an ellipsis.

While upcoming, clicking the request change button emits onRequestChange and clicking the swap button emits onSwap, both with the current status; while on duty, clicking the handoff button emits onHandoff and clicking the check in button emits onCheckIn, both with the current status; while completed, swapped or off, clicking the view details button emits onDetail with the current status. None of these button clicks emit onClick; clicking elsewhere on the card emits onClick.

## Copy Shift Code

Clicking the copy button copies the shift code with `uni.setClipboardData` and emits onCopy with the shift code after a successful copy; clicking the copy button does not emit onClick. When isCopyable is false the copy button is hidden, and copyText customizes the copy button text. When isDisabled is true the copy button is hidden and calling the exposed copy does not copy.

## On Duty

```vue
<template>
  <see-shift-card
    title="Night shift"
    shift-code="SH20261225003"
    date="2026-12-25"
    weekday="Fri"
    start-time="22:00"
    end-time="06:00"
    duration="8 hours"
    location="Emergency department nurse station"
    assignee="Li Si"
    note="Handoff: check the patient in bed 3 every hour"
    status="onDuty"
    @onCheckIn="onCheckIn"
    @onHandoff="onHandoff"
  />
</template>

<script setup>
const onCheckIn = (status) => console.log('checkIn', status)
const onHandoff = (status) => console.log('handoff', status)
</script>
```

The exposed checkIn and handoff emit onCheckIn and onHandoff only in the onDuty status and when not disabled; calling them otherwise emits nothing.

## Status

```vue
<template>
  <see-shift-card title="Afternoon shift" shift-code="SH20261224002" date="2026-12-24" weekday="Thu" status="completed" @onDetail="onDetail" />
  <see-shift-card title="Evening shift" shift-code="SH20261226004" date="2026-12-26" weekday="Sat" status="swapped" @onDetail="onDetail" />
  <see-shift-card title="Day off" date="2026-12-27" weekday="Sun" status="off" @onDetail="onDetail" />
</template>

<script setup>
const onDetail = (status) => console.log('detail', status)
</script>
```

The status label shows "Upcoming" for upcoming, "On duty" for onDuty, "Completed" for completed, "Swapped" for swapped and "Off" for off. The upcoming status shows "Request change" and "Swap" buttons; the onDuty status shows "Handoff" and "Check in" buttons; the completed, swapped and off statuses show a "View details" button. An invalid status falls back to upcoming. Use requestChangeText, swapText, handoffText, checkInText and detailText to customize the button texts.

The exposed swap and requestChange emit onSwap and onRequestChange only in the upcoming status and when not disabled; calling them otherwise emits nothing.

## Hidden Buttons and Disabled

```vue
<template>
  <see-shift-card title="Morning shift" shift-code="SH20261229001" status="upcoming" :is-show-actions="false" />
  <see-shift-card title="Morning shift" shift-code="SH20261229001" status="upcoming" is-disabled />
</template>
```

When isShowActions is false the action button area is hidden. When isDisabled is true, the action buttons are greyed out and do not emit events, clicking the card does not emit onClick, and the copy button is hidden.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | `''` | Shift title/name |
| `shiftCode` | `string` | `''` | Shift code; hidden when empty |
| `date` | `string` | `''` | Date text; the date row is hidden when both date and weekday are empty |
| `weekday` | `string` | `''` | Weekday text; joined with date by a space |
| `startTime` | `string` | `''` | Start time text; shows - when empty |
| `endTime` | `string` | `''` | End time text; shows - when empty |
| `duration` | `string` | `''` | Shift duration text (e.g. 8 hours) |
| `location` | `string` | `''` | Location/post; hidden when empty |
| `assignee` | `string` | `''` | Assignee; hidden when empty |
| `note` | `string` | `''` | Handoff note; hidden when empty, shows at most 2 lines |
| `status` | `'upcoming' \| 'onDuty' \| 'completed' \| 'swapped' \| 'off'` | `'upcoming'` | Status; invalid values fall back to upcoming |
| `swapText` | `string` | `''` | Custom swap button text; the built-in text is used when empty |
| `requestChangeText` | `string` | `''` | Custom request change button text; the built-in text is used when empty |
| `checkInText` | `string` | `''` | Custom check in button text; the built-in text is used when empty |
| `handoffText` | `string` | `''` | Custom handoff button text; the built-in text is used when empty |
| `detailText` | `string` | `''` | Custom view details button text; the built-in text is used when empty |
| `copyText` | `string` | `''` | Custom copy button text; the built-in text is used when empty |
| `isCopyable` | `boolean` | `true` | Whether to show the copy shift code button |
| `isShowActions` | `boolean` | `true` | Whether to show action buttons (request change and swap while upcoming, handoff and check in while on duty, view details while completed, swapped or off) |
| `isDisabled` | `boolean` | `false` | Whether to disable card clicks, copying and the action buttons |
| `ariaLabel` | `string` | `''` | Accessible label; when empty it joins "Shift", shift title, shift code, date and weekday, and status text with spaces |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onSwap` | `status: ShiftCardStatus` | Swap button clicked while upcoming (does not emit onClick; not emitted when disabled) |
| `onRequestChange` | `status: ShiftCardStatus` | Request change button clicked while upcoming (does not emit onClick; not emitted when disabled) |
| `onCheckIn` | `status: ShiftCardStatus` | Check in button clicked while on duty (does not emit onClick; not emitted when disabled) |
| `onHandoff` | `status: ShiftCardStatus` | Handoff button clicked while on duty (does not emit onClick; not emitted when disabled) |
| `onDetail` | `status: ShiftCardStatus` | View details button clicked while completed, swapped or off (does not emit onClick; not emitted when disabled) |
| `onCopy` | `shiftCode: string` | Emitted after the shift code is copied successfully (does not emit onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `ShiftCardStatus` | Current status (invalid values fall back to upcoming) |
| `swap` | `() => void` | Swap (emits onSwap only while upcoming and not disabled) |
| `requestChange` | `() => void` | Request change (emits onRequestChange only while upcoming and not disabled) |
| `checkIn` | `() => void` | Check in (emits onCheckIn only while on duty and not disabled) |
| `handoff` | `() => void` | Handoff (emits onHandoff only while on duty and not disabled) |
| `copy` | `() => void` | Copy the shift code (does nothing when disabled or not copyable) |
