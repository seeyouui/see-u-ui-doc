---
layout: doc
outline: deep
title: AttendanceCard
titleTemplate: SeeYouUI - AttendanceCard
description: SeeYouUI component library seeAttendanceCard attendance card component
iframeSrc: /pages/seeAttendanceCard/index
---

# AttendanceCard

Attendance card: shows the date/shift title, location/Wi-Fi label, clock-in and clock-out times, work duration and note. Supports pending/normal/late/early/absent/leave statuses; while pending it shows a clock-in button before clock-in and a clock-out button after clock-in, late, early leave and absent show supplement and appeal buttons, and normal and on leave show a view details button. Useful for enterprise HR attendance clock-in, shift records and abnormal attendance handling.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  | Mini Program |
| `:-------:` | `:--------:` | :--: | :----------: |
| `✅` | `✅` |  ✅  |      ✅      |

## Basic Usage

```vue
<template>
  <see-attendance-card
    title="Fri 12-25 · Morning shift 09:00-18:00"
    location="HQ Building · Wi-Fi Office-5G"
    :clock-in-time="clockInTime"
    status="pending"
    @onClockIn="onClockIn"
    @onClockOut="onClockOut"
    @onClick="onClick"
  />
</template>

<script setup>
import { ref } from 'vue'

const clockInTime = ref('')
const onClockIn = () => {
  clockInTime.value = '08:56'
}
const onClockOut = () => console.log('clock out')
const onClick = () => console.log('click')
</script>
```

When location is empty, the location row is hidden; when clockInTime or clockOutTime is empty, "-" is shown in its place; when note is empty, the note is hidden, and the note shows at most 2 lines with the overflow omitted.

While pending and clockInTime is empty, the "Clock in" button is shown and clicking it emits onClockIn; while pending and clockInTime is not empty, the "Clock out" button is shown and clicking it emits onClockOut. The late, early leave and absent statuses show "Supplement" and "Appeal" buttons, which emit onSupplement and onAppeal with the current status; the normal and on leave statuses show the "View details" button, which emits onDetail with the current status. Clicking these buttons does not emit onClick; clicking elsewhere on the card emits onClick.

## Abnormal Attendance

```vue
<template>
  <see-attendance-card
    title="Thu 12-24 · Morning shift"
    location="HQ Building"
    clock-in-time="09:26"
    clock-out-time="18:05"
    duration="8h 39m"
    note="Late due to subway failure"
    status="late"
    @onSupplement="onSupplement"
    @onAppeal="onAppeal"
  />
</template>

<script setup>
const onSupplement = (status) => console.log('supplement', status)
const onAppeal = (status) => console.log('appeal', status)
</script>
```

In the late status the clock-in time is shown in the warning color, and in the early status the clock-out time is shown in the warning color.

## Status

```vue
<template>
  <see-attendance-card title="Mon 12-21 · Morning shift" clock-in-time="08:52" clock-out-time="18:10" duration="9h 18m" status="normal" @onDetail="onDetail" />
  <see-attendance-card title="Wed 12-23 · Morning shift" clock-in-time="08:50" clock-out-time="17:10" status="early" @onSupplement="onSupplement" />
  <see-attendance-card title="Tue 12-22 · Morning shift" note="No clock-in and no leave" status="absent" @onAppeal="onAppeal" />
  <see-attendance-card title="Fri 12-18 · Morning shift" note="Annual leave" status="leave" @onDetail="onDetail" />
</template>

<script setup>
const onDetail = (status) => console.log('detail', status)
const onSupplement = (status) => console.log('supplement', status)
const onAppeal = (status) => console.log('appeal', status)
</script>
```

The status tag shows "Pending" for pending, "Normal" for normal, "Late" for late, "Early leave" for early, "Absent" for absent and "On leave" for leave. The pending status shows the clock-in or clock-out button; the late, early and absent statuses show "Supplement" and "Appeal" buttons; the normal and leave statuses show the "View details" button. An invalid status falls back to pending. Use clockInText, clockOutText, supplementText, appealText and detailText to customize the button texts.

The exposed clockIn emits onClockIn only while pending, before clock-in and not disabled; clockOut emits onClockOut only while pending, after clock-in and not disabled; supplement and appeal emit onSupplement and onAppeal only while late, early or absent and not disabled. Calling them otherwise does not emit events.

## Hidden Buttons and Disabled

```vue
<template>
  <see-attendance-card title="Fri 12-25 · Morning shift" status="pending" :is-show-actions="false" />
  <see-attendance-card title="Sat 12-26 · Overtime shift" location="HQ Building" status="pending" is-disabled />
</template>
```

When isShowActions is false, the action button area is hidden. When isDisabled is true, the action buttons are greyed out and clicking them emits nothing, and clicking the card does not emit onClick.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | `''` | Date/shift title (such as Fri 12-25 · Morning shift) |
| `location` | `string` | `''` | Location/Wi-Fi label; hidden when empty |
| `clockInTime` | `string` | `''` | Clock-in time; "-" is shown when empty; while pending, the clock-in button is shown when empty, otherwise the clock-out button |
| `clockOutTime` | `string` | `''` | Clock-out time; "-" is shown when empty |
| `duration` | `string` | `''` | Work duration text (such as 8h 30m) |
| `note` | `string` | `''` | Note; hidden when empty; shows at most 2 lines with overflow omitted |
| `status` | `'pending' \| 'normal' \| 'late' \| 'early' \| 'absent' \| 'leave'` | `'pending'` | Status; invalid values fall back to pending |
| `clockInText` | `string` | `''` | Custom clock-in button text; the built-in text is used when empty |
| `clockOutText` | `string` | `''` | Custom clock-out button text; the built-in text is used when empty |
| `supplementText` | `string` | `''` | Custom supplement button text; the built-in text is used when empty |
| `appealText` | `string` | `''` | Custom appeal button text; the built-in text is used when empty |
| `detailText` | `string` | `''` | Custom view details button text; the built-in text is used when empty |
| `isShowActions` | `boolean` | `true` | Whether to show action buttons (clock in/out while pending, supplement and appeal for late/early/absent, view details for normal/leave) |
| `isDisabled` | `boolean` | `false` | Whether to disable card clicks and the action buttons |
| `ariaLabel` | `string` | `''` | Accessible label; when empty it joins "Attendance", date/shift title and status text with spaces |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onClockIn` | - | Clock-in button clicked while pending and before clock-in (does not emit onClick; not emitted when disabled) |
| `onClockOut` | - | Clock-out button clicked while pending and after clock-in (does not emit onClick; not emitted when disabled) |
| `onSupplement` | `status: AttendanceCardStatus` | Supplement button clicked while late, early or absent (does not emit onClick; not emitted when disabled) |
| `onAppeal` | `status: AttendanceCardStatus` | Appeal button clicked while late, early or absent (does not emit onClick; not emitted when disabled) |
| `onDetail` | `status: AttendanceCardStatus` | View details button clicked while normal or on leave (does not emit onClick; not emitted when disabled) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `AttendanceCardStatus` | Current status (invalid values fall back to pending) |
| `clockIn` | `() => void` | Clock in (emits onClockIn only while pending, before clock-in and not disabled) |
| `clockOut` | `() => void` | Clock out (emits onClockOut only while pending, after clock-in and not disabled) |
| `supplement` | `() => void` | Supplement (emits onSupplement only while late/early/absent and not disabled) |
| `appeal` | `() => void` | Appeal (emits onAppeal only while late/early/absent and not disabled) |
