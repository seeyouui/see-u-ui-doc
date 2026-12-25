---
layout: doc
outline: deep
title: ChargingCard
titleTemplate: SeeYouUI - ChargingCard
description: SeeYouUI component library seeChargingCard charging card component
iframeSrc: /pages/seeChargingCard/index
---

# ChargingCard

Charging card: shows the station name, charger/gun code (copyable), connector type (DC/AC), power (kW), battery SOC percentage with a progress bar, energy delivered (kWh), elapsed duration and fee. Supports idle/charging/completed/fault/reserved statuses; idle shows reserve and start buttons, charging shows a stop button, completed shows view details and pay buttons, fault shows view details and report buttons, and reserved shows cancel and start buttons. Useful for EV charging, charging station operations and charging order lists.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  | Mini Program |
| `:-------:` | `:--------:` | :--: | :----------: |
| `✅` | `✅` |  ✅  |      ✅      |

## Basic Usage

```vue
<template>
  <see-charging-card
    station-name="Tech Park Supercharger"
    charger-code="GUN-A03"
    connector-type="DC fast"
    :power="120"
    :soc="62"
    :energy="18.6"
    duration="00:25:40"
    :amount="27.9"
    status="charging"
    @onStop="onStop"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onStop = (status) => console.log('stop', status)
const onCopy = (code) => console.log('copy', code)
const onClick = () => console.log('click')
</script>
```

When chargerCode is empty the charger code and copy button are hidden; when both connectorType and power are empty that row is hidden; when energy, duration and amount are all empty the stats row is hidden.

power and energy accept a number or a string: a non-negative finite number or numeric string is shown as "value kW" and "value kWh" respectively, a non-numeric string is shown as is, and a negative or non-finite number is hidden. A non-negative finite number or numeric string amount is shown with two decimals and currency (¥ by default), a non-numeric string is shown as is, and a negative or non-finite number is hidden.

soc accepts a number or a string: a number or numeric string is rounded to an integer, clamped to 0-100 and shown as a percentage with a progress bar; a non-numeric string is shown as is without a progress bar; an empty or non-finite value is hidden. When isShowSoc is false the battery SOC is hidden.

While idle, clicking the reserve button emits onReserve and clicking the start button emits onStart; while charging, clicking the stop button emits onStop; while completed, clicking the view details button emits onDetail and clicking the pay button emits onPay; while fault, clicking the view details button emits onDetail and clicking the report button emits onReport; while reserved, clicking the cancel button emits onCancel and clicking the start button emits onStart. These events carry the current status, and none of these button clicks emit onClick; clicking elsewhere on the card emits onClick.

## Copy Charger Code

Clicking the copy button copies the charger code with `uni.setClipboardData` and emits onCopy with the charger code after a successful copy; clicking the copy button does not emit onClick. When isCopyable is false the copy button is hidden, and copyText customizes the copy button text. When isDisabled is true the copy button is hidden and calling the exposed copy does not copy.

## Status

```vue
<template>
  <see-charging-card station-name="Civic Center Charging Station" charger-code="GUN-B12" connector-type="AC slow" :power="7" status="idle" @onReserve="onReserve" @onStart="onStart" />
  <see-charging-card station-name="Civic Center Charging Station" charger-code="GUN-B12" :soc="100" :energy="32.4" :amount="35.64" status="completed" @onDetail="onDetail" @onPay="onPay" />
  <see-charging-card station-name="Convention Center Charging Station" charger-code="GUN-C07" status="fault" @onDetail="onDetail" @onReport="onReport" />
  <see-charging-card station-name="Tech Park Supercharger" charger-code="GUN-A05" :soc="35" status="reserved" @onCancel="onCancel" @onStart="onStart" />
</template>

<script setup>
const onReserve = (status) => console.log('reserve', status)
const onStart = (status) => console.log('start', status)
const onDetail = (status) => console.log('detail', status)
const onPay = (status) => console.log('pay', status)
const onReport = (status) => console.log('report', status)
const onCancel = (status) => console.log('cancel', status)
</script>
```

The status tag shows "Idle" for idle, "Charging" for charging, "Completed" for completed, "Fault" for fault and "Reserved" for reserved. idle shows "Reserve" and "Start" buttons; charging shows a "Stop" button; completed shows "View details" and "Pay" buttons; fault shows "View details" and "Report" buttons; reserved shows "Cancel" and "Start" buttons. An invalid status falls back to idle. reserveText, startText, stopText, payText, detailText, reportText and cancelText customize the button texts.

The exposed reserve emits onReserve only while idle and not disabled; the exposed start emits onStart only while idle or reserved and not disabled; the exposed stop emits onStop only while charging and not disabled; the exposed pay emits onPay only while completed and not disabled; the exposed report emits onReport only while fault and not disabled; the exposed cancel emits onCancel only while reserved and not disabled. Otherwise calling them emits nothing.

## Hide Buttons and Disabled

```vue
<template>
  <see-charging-card station-name="Tech Park Supercharger" charger-code="GUN-A03" :soc="62" status="charging" :is-show-actions="false" />
  <see-charging-card station-name="Tech Park Supercharger" charger-code="GUN-A03" :soc="62" status="charging" is-disabled />
</template>
```

When isShowActions is false the action button area is hidden. When isDisabled is true the action buttons are greyed out and clicking them emits nothing, clicking the card does not emit onClick, and the copy button is hidden.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `stationName` | `string` | `''` | Station name |
| `chargerCode` | `string` | `''` | Charger / gun code; hidden when empty |
| `connectorType` | `string` | `''` | Connector type, such as DC fast / AC slow; hidden when empty |
| `power` | `number \| string` | `''` | Charging power; a non-negative finite number or numeric string is shown as kW, a non-numeric string is shown as is, a negative or non-finite number is hidden |
| `soc` | `number \| string` | `''` | Battery SOC; a number or numeric string is shown as a percentage with a progress bar, clamped to 0-100, a non-numeric string is shown as is without a progress bar, empty or non-finite values are hidden |
| `energy` | `number \| string` | `''` | Energy delivered; a non-negative finite number or numeric string is shown as kWh, a non-numeric string is shown as is, a negative or non-finite number is hidden |
| `duration` | `string` | `''` | Elapsed duration text; hidden when empty |
| `amount` | `number \| string` | `''` | Charging fee; a non-negative finite number or numeric string is shown with two decimals and the currency symbol, a non-numeric string is shown as is, a negative or non-finite number is hidden |
| `currency` | `string` | `'¥'` | Currency symbol (used when the fee is numeric) |
| `status` | `'idle' \| 'charging' \| 'completed' \| 'fault' \| 'reserved'` | `'idle'` | Status; invalid values fall back to idle |
| `reserveText` | `string` | `''` | Custom reserve button text; the built-in text is used when empty |
| `startText` | `string` | `''` | Custom start button text; the built-in text is used when empty |
| `stopText` | `string` | `''` | Custom stop button text; the built-in text is used when empty |
| `payText` | `string` | `''` | Custom pay button text; the built-in text is used when empty |
| `detailText` | `string` | `''` | Custom view details button text; the built-in text is used when empty |
| `reportText` | `string` | `''` | Custom report button text; the built-in text is used when empty |
| `cancelText` | `string` | `''` | Custom cancel button text; the built-in text is used when empty |
| `copyText` | `string` | `''` | Custom copy button text; the built-in text is used when empty |
| `isCopyable` | `boolean` | `true` | Whether to show the copy charger code button |
| `isShowSoc` | `boolean` | `true` | Whether to show the battery SOC |
| `isShowActions` | `boolean` | `true` | Whether to show action buttons (reserve and start while idle, stop while charging, view details and pay while completed, view details and report while fault, cancel and start while reserved) |
| `isDisabled` | `boolean` | `false` | Whether to disable card clicks, copying and the action buttons |
| `ariaLabel` | `string` | `''` | Accessible label; when empty it joins "Charging", station name, charger code and status text with spaces |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Click the card (not emitted when disabled) |
| `onReserve` | `status: ChargingCardStatus` | Click the reserve button while idle (does not emit onClick; not emitted when disabled) |
| `onStart` | `status: ChargingCardStatus` | Click the start button while idle or reserved (does not emit onClick; not emitted when disabled) |
| `onStop` | `status: ChargingCardStatus` | Click the stop button while charging (does not emit onClick; not emitted when disabled) |
| `onPay` | `status: ChargingCardStatus` | Click the pay button while completed (does not emit onClick; not emitted when disabled) |
| `onDetail` | `status: ChargingCardStatus` | Click the view details button while completed or fault (does not emit onClick; not emitted when disabled) |
| `onReport` | `status: ChargingCardStatus` | Click the report button while fault (does not emit onClick; not emitted when disabled) |
| `onCancel` | `status: ChargingCardStatus` | Click the cancel button while reserved (does not emit onClick; not emitted when disabled) |
| `onCopy` | `chargerCode: string` | Emitted after the charger code is copied successfully (does not emit onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `ChargingCardStatus` | Current status (invalid values fall back to idle) |
| `soc` | `number` | Battery SOC percentage (integer from 0 to 100; 0 when there is no valid value) |
| `reserve` | `() => void` | Reserve (emits onReserve only while idle and not disabled) |
| `start` | `() => void` | Start charging (emits onStart only while idle or reserved and not disabled) |
| `stop` | `() => void` | Stop charging (emits onStop only while charging and not disabled) |
| `pay` | `() => void` | Pay (emits onPay only while completed and not disabled) |
| `report` | `() => void` | Report (emits onReport only while fault and not disabled) |
| `cancel` | `() => void` | Cancel reservation (emits onCancel only while reserved and not disabled) |
| `copy` | `() => void` | Copy the charger code (does nothing when disabled or not copyable) |
