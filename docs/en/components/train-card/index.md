---
layout: doc
outline: deep
title: TrainCard
titleTemplate: SeeYouUI - TrainCard
description: SeeYouUI component library seeTrainCard train ticket card component
iframeSrc: /pages/seeTrainCard/index
---

# TrainCard

Train ticket card: shows the train number, train type, departure date, departure/arrival times and stations, duration, day offset, gate, carriage, seat, seat class, passenger and fare. Supports pending/ticketed/departed/arrived/refunded statuses and an action button. Useful for train ticket orders, trip lists and travel reminders.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  | Mini Program |
| `:-------:` | `:--------:` | :--: | :----------: |
| `✅` | `✅` |  ✅  |      ✅      |

## Basic Usage

```vue
<template>
  <see-train-card
    train-no="G1234"
    train-type="High-speed"
    date-text="Fri 12-25"
    depart-time="08:00"
    arrive-time="12:28"
    from-station="Shanghai Hongqiao"
    to-station="Beijing South"
    duration-text="4h 28m"
    gate="A12"
    carriage="05"
    seat="12A"
    seat-class="Second class"
    passenger="Zhang San"
    :price="553"
    @onAction="onAction"
    @onClick="onClick"
  />
</template>

<script setup>
const onAction = (status) => console.log('action', status)
const onClick = () => console.log('click')
</script>
```

When trainType, dateText or durationText is empty, the train type, departure date or duration is hidden respectively. When dayOffset is empty the day offset is hidden; for overnight trips pass a text such as `+1`. Empty gate, carriage, seat, seatClass and passenger items are hidden; when all of them are empty the info row is hidden.

Clicking the action button emits onAction with the current status (an invalid status falls back to ticketed) and does not emit onClick; clicking the rest of the card emits onClick.

## Number Rules

- price is clamped to be no less than 0; values that cannot be converted to a finite number (such as NaN or Infinity) are treated as 0, and the result is formatted with the number of decimals given by decimals.
- decimals is floored and clamped to 0-4; values that cannot be converted to a finite number are treated as 2.

## Status

```vue
<template>
  <see-train-card train-no="D2286" depart-time="18:10" arrive-time="20:05" from-station="Hangzhou East" to-station="Nanjing South" :price="117.5" status="pending" />
  <see-train-card train-no="Z282" depart-time="21:20" arrive-time="07:45" day-offset="+1" from-station="Beijing" to-station="Xi'an" :price="263.5" status="departed" />
  <see-train-card train-no="G7" depart-time="09:00" arrive-time="13:28" from-station="Beijing South" to-station="Shanghai Hongqiao" :price="553" status="arrived" />
  <see-train-card train-no="G101" depart-time="10:00" arrive-time="11:30" from-station="Shanghai" to-station="Nanjing" :price="134.5" status="refunded" />
</template>
```

The status label shows "Pending" for pending, "Ticketed" for ticketed, "Departed" for departed, "Arrived" for arrived and "Refunded" for refunded. The action button text is "Pay" for pending, "View ticket" for ticketed, "View details" for departed, "Book again" for arrived and "Refunded" for refunded. In the refunded status the departure/arrival times and the fare are struck through, and the button is greyed out and does not emit onAction when clicked. An invalid status falls back to ticketed. Use buttonText to customize the button text.

## Hidden Button and Disabled

```vue
<template>
  <see-train-card train-no="G1234" depart-time="08:00" arrive-time="12:28" :price="553" :is-show-button="false" />
  <see-train-card train-no="G88" depart-time="07:30" arrive-time="09:10" :price="74.5" status="pending" is-disabled />
</template>
```

When isDisabled is true, the action button is greyed out and does not emit onAction, and clicking the card does not emit onClick.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `trainNo` | `string` | `''` | Train number |
| `trainType` | `string` | `''` | Train type text (e.g. High-speed); hidden when empty |
| `dateText` | `string` | `''` | Departure date text; hidden when empty |
| `departTime` | `string` | `''` | Departure time |
| `arriveTime` | `string` | `''` | Arrival time |
| `fromStation` | `string` | `''` | Departure station |
| `toStation` | `string` | `''` | Arrival station |
| `durationText` | `string` | `''` | Duration text; hidden when empty |
| `dayOffset` | `string` | `''` | Day offset text (e.g. +1); hidden when empty |
| `gate` | `string` | `''` | Boarding gate; hidden when empty |
| `carriage` | `string` | `''` | Carriage number; hidden when empty |
| `seat` | `string` | `''` | Seat number; hidden when empty |
| `seatClass` | `string` | `''` | Seat class; hidden when empty |
| `passenger` | `string` | `''` | Passenger; hidden when empty |
| `price` | `number \| string` | `0` | Fare. Clamped to be no less than 0; non-finite values are treated as 0 |
| `decimals` | `number` | `2` | Price decimal places. Floored and clamped to 0-4; non-finite values are treated as 2 |
| `currency` | `string` | `'¥'` | Currency symbol |
| `status` | `'pending' \| 'ticketed' \| 'departed' \| 'arrived' \| 'refunded'` | `'ticketed'` | Status; invalid values fall back to ticketed |
| `buttonText` | `string` | `''` | Custom button text; the built-in text for the status is used when empty |
| `isShowButton` | `boolean` | `true` | Whether to show the action button |
| `isDisabled` | `boolean` | `false` | Whether to disable card clicks and the action button |
| `ariaLabel` | `string` | `''` | Accessible label; when empty it joins "Train ticket", train number, departure station, arrival station and status text with spaces |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onAction` | `status: TrainCardStatus` | Action button clicked (does not emit onClick; not emitted when refunded or disabled) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `TrainCardStatus` | Current status (invalid values fall back to ticketed) |
| `price` | `string` | Formatted fare (without the currency symbol) |
