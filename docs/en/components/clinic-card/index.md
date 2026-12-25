---
layout: doc
outline: deep
title: ClinicCard
titleTemplate: SeeYouUI - ClinicCard
description: SeeYouUI component library seeClinicCard clinic card component
iframeSrc: /pages/seeClinicCard/index
---

# ClinicCard

Clinic card: shows the hospital and department, doctor name and title, visit/queue number (copyable), patient name, appointment time and room/floor, and consultation fee. Supports booked/waiting/inProgress/completed/canceled/missed statuses; booked shows cancel and check-in buttons, waiting shows a view queue button, inProgress shows a view details button, completed shows rebook and view report buttons, and canceled and missed show view details and rebook buttons. Useful for internet hospitals, outpatient registration and visit record lists.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  | Mini Program |
| `:-------:` | `:--------:` | :--: | :----------: |
| `✅` | `✅` |  ✅  |      ✅      |

## Basic Usage

```vue
<template>
  <see-clinic-card
    hospital="First People's Hospital"
    department="Cardiology"
    doctor-name="Dr. Wang"
    doctor-title="Chief Physician"
    queue-no="A012"
    patient-name="Zhang San"
    appointment-time="2026-12-26 09:30"
    room="Outpatient 3F 305"
    :fee="25"
    status="booked"
    @onCheckIn="onCheckIn"
    @onCancel="onCancel"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onCheckIn = (status) => console.log('checkIn', status)
const onCancel = (status) => console.log('cancel', status)
const onCopy = (code) => console.log('copy', code)
const onClick = () => console.log('click')
</script>
```

When department is empty the department is hidden; when queueNo is empty the queue number and copy button are hidden; when both doctorName and doctorTitle are empty the doctor row is hidden; when patientName is empty the patient is hidden; when both appointmentTime and room are empty that row is hidden.

fee accepts a number or a string: a non-negative finite number or numeric string is shown with two decimals and currency (¥ by default), a non-numeric string is shown as is, and an empty, negative or non-finite value hides the fee.

While booked, clicking the cancel button emits onCancel and clicking the check-in button emits onCheckIn; while waiting, clicking the view queue button emits onViewQueue; while in progress, clicking the view details button emits onDetail; while completed, clicking the rebook button emits onRebook and clicking the view report button emits onReport; while canceled or missed, clicking the view details button emits onDetail and clicking the rebook button emits onRebook. These events carry the current status, and none of these button clicks emit onClick; clicking elsewhere on the card emits onClick.

## Copy Queue Number

Clicking the copy button copies the queue number with `uni.setClipboardData` and emits onCopy with the queue number after a successful copy; clicking the copy button does not emit onClick. When isCopyable is false the copy button is hidden, and copyText customizes the copy button text. When isDisabled is true the copy button is hidden and calling the exposed copy does not copy.

## Status

```vue
<template>
  <see-clinic-card hospital="First People's Hospital" department="Respiratory" doctor-name="Dr. Li" queue-no="B007" status="waiting" @onViewQueue="onViewQueue" />
  <see-clinic-card hospital="First People's Hospital" department="Respiratory" doctor-name="Dr. Li" queue-no="B007" status="inProgress" @onDetail="onDetail" />
  <see-clinic-card hospital="TCM Hospital" department="Acupuncture" doctor-name="Dr. Zhao" queue-no="C021" status="completed" @onRebook="onRebook" @onReport="onReport" />
  <see-clinic-card hospital="TCM Hospital" department="Orthopedics" doctor-name="Dr. Sun" queue-no="D003" status="canceled" @onDetail="onDetail" @onRebook="onRebook" />
  <see-clinic-card hospital="First People's Hospital" department="Ophthalmology" doctor-name="Dr. Zhou" queue-no="E015" status="missed" @onDetail="onDetail" @onRebook="onRebook" />
</template>

<script setup>
const onViewQueue = (status) => console.log('viewQueue', status)
const onDetail = (status) => console.log('detail', status)
const onRebook = (status) => console.log('rebook', status)
const onReport = (status) => console.log('report', status)
</script>
```

The status tag shows "Booked" for booked, "Waiting" for waiting, "In progress" for inProgress, "Completed" for completed, "Canceled" for canceled and "Missed" for missed. booked shows "Cancel" and "Check in" buttons; waiting shows a "View queue" button; inProgress shows a "View details" button; completed shows "Rebook" and "View report" buttons; canceled and missed show "View details" and "Rebook" buttons. An invalid status falls back to booked. cancelText, checkInText, viewQueueText, detailText, reportText and rebookText customize the button texts.

The exposed cancel and checkIn emit onCancel and onCheckIn only while booked and not disabled; the exposed viewQueue emits onViewQueue only while waiting and not disabled; the exposed report emits onReport only while completed and not disabled; the exposed rebook emits onRebook only while completed, canceled or missed and not disabled. Otherwise calling them emits nothing.

## Hide Buttons and Disabled

```vue
<template>
  <see-clinic-card hospital="First People's Hospital" department="Cardiology" queue-no="A012" status="booked" :is-show-actions="false" />
  <see-clinic-card hospital="First People's Hospital" department="Cardiology" queue-no="A012" status="booked" is-disabled />
</template>
```

When isShowActions is false the action button area is hidden. When isDisabled is true the action buttons are greyed out and clicking them emits nothing, clicking the card does not emit onClick, and the copy button is hidden.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `hospital` | `string` | `''` | Hospital name |
| `department` | `string` | `''` | Department; hidden when empty |
| `doctorName` | `string` | `''` | Doctor name; the doctor row is hidden when both name and title are empty |
| `doctorTitle` | `string` | `''` | Doctor title; the doctor row is hidden when both name and title are empty |
| `queueNo` | `string` | `''` | Visit / queue number; hidden when empty |
| `patientName` | `string` | `''` | Patient name; hidden when empty |
| `appointmentTime` | `string` | `''` | Appointment time text; that row is hidden when both time and room are empty |
| `room` | `string` | `''` | Room / floor; that row is hidden when both time and room are empty |
| `fee` | `number \| string` | `''` | Consultation fee; a non-negative finite number or numeric string is shown with two decimals and the currency symbol, a non-numeric string is shown as is, empty, negative or non-finite values are hidden |
| `currency` | `string` | `'¥'` | Currency symbol (used when the fee is numeric) |
| `status` | `'booked' \| 'waiting' \| 'inProgress' \| 'completed' \| 'canceled' \| 'missed'` | `'booked'` | Status; invalid values fall back to booked |
| `cancelText` | `string` | `''` | Custom cancel button text; the built-in text is used when empty |
| `checkInText` | `string` | `''` | Custom check-in button text; the built-in text is used when empty |
| `viewQueueText` | `string` | `''` | Custom view queue button text; the built-in text is used when empty |
| `detailText` | `string` | `''` | Custom view details button text; the built-in text is used when empty |
| `reportText` | `string` | `''` | Custom view report button text; the built-in text is used when empty |
| `rebookText` | `string` | `''` | Custom rebook button text; the built-in text is used when empty |
| `copyText` | `string` | `''` | Custom copy button text; the built-in text is used when empty |
| `isCopyable` | `boolean` | `true` | Whether to show the copy queue number button |
| `isShowActions` | `boolean` | `true` | Whether to show action buttons (cancel and check-in while booked, view queue while waiting, view details while in progress, rebook and view report while completed, view details and rebook while canceled or missed) |
| `isDisabled` | `boolean` | `false` | Whether to disable card clicks, copying and the action buttons |
| `ariaLabel` | `string` | `''` | Accessible label; when empty it joins "Clinic", hospital, department, queue number and status text with spaces |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Click the card (not emitted when disabled) |
| `onCancel` | `status: ClinicCardStatus` | Click the cancel button while booked (does not emit onClick; not emitted when disabled) |
| `onCheckIn` | `status: ClinicCardStatus` | Click the check-in button while booked (does not emit onClick; not emitted when disabled) |
| `onViewQueue` | `status: ClinicCardStatus` | Click the view queue button while waiting (does not emit onClick; not emitted when disabled) |
| `onDetail` | `status: ClinicCardStatus` | Click the view details button while in progress, canceled or missed (does not emit onClick; not emitted when disabled) |
| `onReport` | `status: ClinicCardStatus` | Click the view report button while completed (does not emit onClick; not emitted when disabled) |
| `onRebook` | `status: ClinicCardStatus` | Click the rebook button while completed, canceled or missed (does not emit onClick; not emitted when disabled) |
| `onCopy` | `queueNo: string` | Emitted after the queue number is copied successfully (does not emit onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `ClinicCardStatus` | Current status (invalid values fall back to booked) |
| `cancel` | `() => void` | Cancel appointment (emits onCancel only while booked and not disabled) |
| `checkIn` | `() => void` | Check in (emits onCheckIn only while booked and not disabled) |
| `viewQueue` | `() => void` | View queue (emits onViewQueue only while waiting and not disabled) |
| `report` | `() => void` | View report (emits onReport only while completed and not disabled) |
| `rebook` | `() => void` | Rebook (emits onRebook only while completed, canceled or missed and not disabled) |
| `copy` | `() => void` | Copy the queue number (does nothing when disabled or not copyable) |
