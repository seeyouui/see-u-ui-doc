---
layout: doc
outline: deep
title: MeetingCard
titleTemplate: SeeYouUI - MeetingCard
description: SeeYouUI component library seeMeetingCard meeting card component
iframeSrc: /pages/seeMeetingCard/index
---

# MeetingCard

Meeting card: shows the meeting title, meeting ID (copyable), organizer, start/end time and duration, room/location (or an online meeting label) and attendee count. Supports upcoming/ongoing/ended/canceled statuses; while upcoming it shows cancel and join/check-in buttons, while ongoing it shows the join/check-in button, and ended or canceled meetings show a view details button. Useful for enterprise OA meeting lists, meeting room bookings and online meeting entries.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  | Mini Program |
| `:-------:` | `:--------:` | :--: | :----------: |
| `✅` | `✅` |  ✅  |      ✅      |

## Basic Usage

```vue
<template>
  <see-meeting-card
    title="Product weekly"
    meeting-no="812 3456 7890"
    organizer="Zhang San"
    start-time="12-28 10:00"
    end-time="12-28 11:00"
    duration="1 hour"
    location="3F Room A"
    :attendee-count="8"
    status="upcoming"
    @onJoin="onJoin"
    @onCancel="onCancel"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onJoin = (status) => console.log('join', status)
const onCancel = () => console.log('cancel')
const onCopy = (no) => console.log('copy', no)
const onClick = () => console.log('click')
</script>
```

When meetingNo is empty, the meeting ID and copy button are hidden; when organizer is empty, the organizer is hidden. When startTime, endTime and duration are all empty, the time area is hidden; when startTime or endTime is empty, "-" is shown in its place. When location is empty and the meeting is not online, the location row is hidden. A numeric attendeeCount is floored and followed by a unit ("人" in Chinese, "people" in English); a string is shown as is; empty values, negative numbers and non-finite numbers such as NaN or Infinity hide the attendee count.

While upcoming, clicking the cancel button emits onCancel and clicking the join/check-in button emits onJoin with the current status; while ongoing, clicking the join/check-in button emits onJoin; when ended or canceled, clicking the view details button emits onDetail with the current status. Clicking these buttons does not emit onClick; clicking elsewhere on the card emits onClick.

## Copy Meeting ID

Clicking the copy button copies the meeting ID with `uni.setClipboardData` and emits onCopy with the meeting ID after a successful copy; clicking the copy button does not emit onClick. When isCopyable is false the copy button is hidden, and copyText customizes the copy button text. When isDisabled is true the copy button is hidden and calling the exposed copy does not copy.

## Online Meeting

```vue
<template>
  <see-meeting-card
    title="Quarterly review"
    meeting-no="556 1234 0001"
    organizer="Li Si"
    start-time="12-25 14:00"
    end-time="12-25 15:30"
    duration="1.5 hours"
    is-online
    :attendee-count="24"
    status="ongoing"
    @onJoin="onJoin"
  />
</template>

<script setup>
const onJoin = (status) => console.log('join', status)
</script>
```

When isOnline is true and location is empty, the location row shows "Online meeting"; when location is not empty, an "Online meeting" tag is shown before the location. The default join/check-in button text is "Join" for online meetings and "Check in" for offline meetings; use joinText to customize it.

## Status

```vue
<template>
  <see-meeting-card title="Product weekly" meeting-no="812 3456 7890" organizer="Zhang San" duration="1 hour" status="upcoming" @onCancel="onCancel" />
  <see-meeting-card title="Design review" meeting-no="700 2222 3333" organizer="Wang Wu" duration="1 hour" status="ended" @onDetail="onDetail" />
  <see-meeting-card title="Client sync" meeting-no="700 4444 5555" organizer="Zhao Liu" duration="30 min" is-online status="canceled" @onDetail="onDetail" />
</template>

<script setup>
const onCancel = () => console.log('cancel')
const onDetail = (status) => console.log('detail', status)
</script>
```

The status tag shows "Upcoming" for upcoming, "Ongoing" for ongoing, "Ended" for ended and "Canceled" for canceled. The upcoming status shows "Cancel" and the join/check-in button; the ongoing status shows only the join/check-in button; the ended and canceled statuses show the "View details" button. An invalid status falls back to upcoming. Use joinText, cancelText and detailText to customize the button texts.

The exposed join emits onJoin only while upcoming or ongoing and not disabled; the exposed cancel emits onCancel only while upcoming and not disabled. Calling them otherwise does not emit events.

## Hidden Buttons and Disabled

```vue
<template>
  <see-meeting-card title="Product weekly" meeting-no="812 3456 7890" duration="1 hour" status="upcoming" :is-show-actions="false" />
  <see-meeting-card title="Year-end summary" meeting-no="900 1111 2222" organizer="Zhang San" duration="3 hours" location="1F Hall" status="upcoming" is-disabled />
</template>
```

When isShowActions is false, the action button area is hidden. When isDisabled is true, the action buttons are greyed out and clicking them emits nothing, clicking the card does not emit onClick, and the copy button is hidden.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | `''` | Meeting title |
| `meetingNo` | `string` | `''` | Meeting ID; hidden when empty |
| `organizer` | `string` | `''` | Organizer; hidden when empty |
| `startTime` | `string` | `''` | Start time text; "-" is shown when empty |
| `endTime` | `string` | `''` | End time text; "-" is shown when empty |
| `duration` | `string` | `''` | Duration text (such as 1 hour or 30 min) |
| `location` | `string` | `''` | Room/location; shows "Online meeting" when empty for online meetings, and hides the location row when empty for offline meetings |
| `isOnline` | `boolean` | `false` | Whether the meeting is online; shows the "Online meeting" tag, and the default join button text is "Join" (offline: "Check in") |
| `attendeeCount` | `number \| string` | `''` | Attendee count; numbers get a unit appended and strings are shown as is; hidden when empty, negative or non-finite |
| `status` | `'upcoming' \| 'ongoing' \| 'ended' \| 'canceled'` | `'upcoming'` | Status; invalid values fall back to upcoming |
| `joinText` | `string` | `''` | Custom join/check-in button text; when empty, "Join" is used online and "Check in" offline |
| `cancelText` | `string` | `''` | Custom cancel button text; the built-in text is used when empty |
| `detailText` | `string` | `''` | Custom view details button text; the built-in text is used when empty |
| `copyText` | `string` | `''` | Custom copy button text; the built-in text is used when empty |
| `isCopyable` | `boolean` | `true` | Whether to show the copy meeting ID button |
| `isShowActions` | `boolean` | `true` | Whether to show action buttons (cancel and join/check-in while upcoming, join/check-in while ongoing, view details when ended or canceled) |
| `isDisabled` | `boolean` | `false` | Whether to disable card clicks, copying and the action buttons |
| `ariaLabel` | `string` | `''` | Accessible label; when empty it joins "Meeting", meeting title, meeting ID and status text with spaces |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onJoin` | `status: MeetingCardStatus` | Join/check-in button clicked while upcoming or ongoing (does not emit onClick; not emitted when disabled) |
| `onCancel` | - | Cancel button clicked while upcoming (does not emit onClick; not emitted when disabled) |
| `onDetail` | `status: MeetingCardStatus` | View details button clicked when ended or canceled (does not emit onClick; not emitted when disabled) |
| `onCopy` | `meetingNo: string` | Emitted after the meeting ID is copied successfully (does not emit onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `MeetingCardStatus` | Current status (invalid values fall back to upcoming) |
| `join` | `() => void` | Join/check in (emits onJoin only while upcoming or ongoing and not disabled) |
| `cancel` | `() => void` | Cancel (emits onCancel only while upcoming and not disabled) |
| `copy` | `() => void` | Copy the meeting ID (does nothing when disabled or not copyable) |
