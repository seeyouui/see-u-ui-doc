---
layout: doc
outline: deep
title: FlightCard
titleTemplate: SeeYouUI - FlightCard
description: SeeYouUI component library seeFlightCard flight card component
iframeSrc: /pages/seeFlightCard/index
---

# FlightCard

Flight card: shows the airline, flight number, departure/arrival airports and times, flight duration, stops, next-day marker, cabin, gate and seat, supports scheduled/boarding/departed/arrived/delayed/cancelled statuses and an action button, commonly used for flight orders, itinerary lists and flight status.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  |  Mini Program  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## Basic Usage

```vue
<template>
  <see-flight-card
    airline="东方航空"
    flight-no="MU5101"
    date-text="2026-12-25 周五"
    from-code="SHA"
    from-city="上海虹桥"
    to-code="PEK"
    to-city="北京首都"
    depart-time="08:30"
    arrive-time="10:45"
    duration-text="2h15m"
    cabin="经济舱"
    @onAction="onAction"
    @onClick="onClick"
  />
</template>

<script setup>
const onAction = (status) => console.log('action', status)
const onClick = () => console.log('click')
</script>
```

When airline, dateText, fromCity, toCity or durationText is empty, the corresponding content is hidden. When cabin, gate and seat are all empty, the bottom info row is hidden; otherwise only the non-empty items are shown.

Clicking the action button emits onAction with the current status (an invalid status falls back to scheduled) and does not emit onClick; clicking the rest of the card emits onClick.

## Stops and Next-day Rules

- stops and dayOffset are converted to numbers, then floored and clamped to 0 or more; a value that is not a finite number (such as NaN or Infinity) is treated as 0.
- When stops is 0, the middle of the route shows "Direct"; when greater than 0, it shows "{count} stop(s)".
- When dayOffset is greater than 0, +N is shown at the top right of the arrival time to indicate that the arrival is on a later day.

## Status

```vue
<template>
  <see-flight-card flight-no="CA1831" from-code="PEK" to-code="CAN" depart-time="21:10" arrive-time="00:25" :day-offset="1" gate="C12" seat="32A" status="boarding" />
  <see-flight-card flight-no="CZ3101" from-code="CAN" to-code="SHA" depart-time="12:00" arrive-time="14:20" :stops="1" status="delayed" />
  <see-flight-card flight-no="HU7601" from-code="HAK" to-code="PEK" depart-time="09:00" arrive-time="12:40" status="cancelled" />
</template>
```

The status tag follows the status: scheduled shows "Scheduled", boarding shows "Boarding", departed shows "Departed", arrived shows "Arrived", delayed shows "Delayed", and cancelled shows "Cancelled". The action button text is "Boarding pass" for boarding, "Cancelled" for cancelled, and "Details" for the other statuses. In the cancelled status the departure and arrival times are struck through, the button is greyed out and clicking it does not emit onAction. An invalid status falls back to scheduled. Use buttonText to customize the button text.

## Hidden Button and Disabled

```vue
<template>
  <see-flight-card flight-no="MU5102" from-code="PEK" to-code="SHA" :is-show-button="false" />
  <see-flight-card flight-no="MU5102" from-code="PEK" to-code="SHA" is-disabled />
</template>
```

When isDisabled is true, the action button is greyed out and clicking it does not emit onAction, and clicking the card does not emit onClick.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `airline` | `string` | `''` | Airline name; hidden when empty |
| `flightNo` | `string` | `''` | Flight number |
| `dateText` | `string` | `''` | Departure date text; hidden when empty |
| `fromCode` | `string` | `''` | Departure airport code |
| `fromCity` | `string` | `''` | Departure city; hidden when empty |
| `toCode` | `string` | `''` | Arrival airport code |
| `toCity` | `string` | `''` | Arrival city; hidden when empty |
| `departTime` | `string` | `''` | Departure time |
| `arriveTime` | `string` | `''` | Arrival time |
| `durationText` | `string` | `''` | Flight duration text; hidden when empty |
| `stops` | `number \| string` | `0` | Number of stops. Floored and clamped to 0 or more; a value that is not a finite number is treated as 0; shows "Direct" when 0 |
| `dayOffset` | `number \| string` | `0` | Days between departure and arrival dates. Floored and clamped to 0 or more; a value that is not a finite number is treated as 0; shows +N when greater than 0 |
| `cabin` | `string` | `''` | Cabin; hidden when empty |
| `gate` | `string` | `''` | Boarding gate; hidden when empty |
| `seat` | `string` | `''` | Seat number; hidden when empty |
| `status` | `'scheduled' \| 'boarding' \| 'departed' \| 'arrived' \| 'delayed' \| 'cancelled'` | `'scheduled'` | Status; invalid values fall back to scheduled |
| `buttonText` | `string` | `''` | Custom button text; uses the built-in text for the status when empty |
| `isShowButton` | `boolean` | `true` | Whether to show the action button |
| `isDisabled` | `boolean` | `false` | Whether to disable clicks and the action button |
| `ariaLabel` | `string` | `''` | Accessibility label; joined from the flight label, flight number, departure code, arrival code, departure time and status text with spaces when empty |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onAction` | `status: FlightCardStatus` | Action button clicked (does not emit onClick; not emitted when cancelled or disabled) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `FlightCardStatus` | Current status (invalid values fall back to scheduled) |
| `stops` | `number` | Normalized number of stops |
| `dayOffset` | `number` | Normalized next-day offset |
