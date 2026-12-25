---
layout: doc
outline: deep
title: CheckIn
titleTemplate: SeeYouUI - CheckIn
description: SeeYouUI seeCheckIn daily check-in
iframeSrc: /pages/seeCheckIn/index
---

# CheckIn

Daily check-in card: shows the check-in streak, daily check-in status and rewards, with a check-in button, checked-today state, day clicks and a bottom tip. Commonly used in member centers and points tasks.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  |  Mini Program  |
| `:-------:` | `:--------:` | :--: | :------------: |
| `✅` | `✅` |  ✅  |       ✅       |

## Basic Usage

```vue
<template>
  <see-check-in :streak="2" :days="days" tip="Check in 7 days in a row for an extra reward" @onCheckIn="onCheckIn" @onDayClick="onDayClick" />
</template>

<script setup>
import { ref } from 'vue'

const days = ref([
  { label: 'Mon', isChecked: true },
  { label: 'Tue', isChecked: true },
  { label: 'Wed', isToday: true, reward: '+3' },
  { label: 'Thu', reward: '+4' },
  { label: 'Fri', reward: '+5' },
  { label: 'Sat', reward: '+6' },
  { label: 'Sun', reward: '+7' }
])

const onCheckIn = () => console.log('check in')
const onDayClick = (index) => console.log(index)
<\/script>
```

Checked days show ✓, unchecked days show the reward text. A day without label shows "Day n". Tapping the check-in button emits onCheckIn; tapping a day emits onDayClick with the day index.

## Checked In Today

```vue
<template>
  <see-check-in :streak="3" :days="days" is-checked-today />
</template>
```

With is-checked-today set, the button shows "Checked in" and is greyed out; tapping it again does not emit onCheckIn.

## Keyboard and Accessibility

The check-in button and the day items are focusable. The check-in button has `tabindex` `0` when it is not disabled and today is not checked in; when `isDisabled` or `isCheckedToday` is `true`, it has `tabindex` `-1` and `aria-disabled="true"`. A day item has `tabindex` `0` when it is not disabled; when `isDisabled` is `true`, it has `tabindex` `-1` and `aria-disabled="true"`. A day item's accessibility label is that day's displayed text.

On H5, Enter or Space on the check-in button or a day item is handled like a click: the check-in button emits `onCheckIn`, and a day item emits `onDayClick`. Space does not scroll the page, and repeated keydown events are ignored. The check-in button does not emit `onCheckIn` when it is disabled or today is already checked in. A day item does not emit `onDayClick` when disabled.

## Day List

When `days` is not an array, it is treated as an empty list and the day row is hidden. Entries in `days` that are `null` or not objects are ignored and are not rendered. After filtering, the default day text "Day n" and the `onDayClick` index are both counted again from 0 over the remaining entries.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | `''` | Title; uses the built-in text when empty |
| `streak` | `number` | `0` | Consecutive check-in days. Floored first; a result not greater than 0, or a value that cannot be converted to a finite number, is treated as 0 |
| `days` | `CheckInDay[]` | `[]` | Daily check-in list, see CheckInDay below |
| `isCheckedToday` | `boolean` | `false` | Whether checked in today |
| `buttonText` | `string` | `''` | Check-in button text; uses the built-in text when empty |
| `checkedText` | `string` | `''` | Checked button text; uses the built-in text when empty |
| `tip` | `string` | `''` | Bottom tip text |
| `isDisabled` | `boolean` | `false` | Whether to disable the check-in button and day clicks |
| `ariaLabel` | `string` | `''` | Accessibility label; joined from title, streak text and button text with spaces when empty |

### CheckInDay

| Prop | Type | Description |
|------|------|-------------|
| `label` | `string` | Day label; shows "Day n" when empty |
| `isChecked` | `boolean` | Whether checked in |
| `isToday` | `boolean` | Whether it is today (highlighted) |
| `reward` | `string` | Reward text shown when not checked in (e.g. +5) |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onCheckIn` | - | Check-in button clicked (not emitted when already checked in or disabled) |
| `onDayClick` | `(index: number)` | Day clicked, returns the day index (not emitted when disabled) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `streak` | `number` | Consecutive check-in days (floored; 0 when the result is not greater than 0 or the value is not finite) |
| `checkedCount` | `number` | Number of checked-in days |
| `buttonLabel` | `string` | Current button text |
