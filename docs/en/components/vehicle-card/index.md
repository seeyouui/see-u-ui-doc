---
layout: doc
outline: deep
title: VehicleCard
titleTemplate: SeeYouUI - VehicleCard
description: SeeYouUI component library seeVehicleCard vehicle card component
iframeSrc: /pages/seeVehicleCard/index
---

# VehicleCard

Vehicle card: shows the vehicle brand/model, plate number (copyable), driver/owner, mileage, fuel/battery level, inspection and insurance expiry dates. Supports available/inUse/reserved/maintenance/offline statuses; the available status shows a reserve button, the inUse status shows report issue and return buttons, the reserved status shows a cancel reservation button, and the maintenance and offline statuses show a view details button. Useful for enterprise fleet management, official vehicle booking and vehicle dispatch.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  | Mini Program |
| `:-------:` | `:--------:` | :--: | :----------: |
| `✅` | `✅` |  ✅  |      ✅      |

## Basic Usage

```vue
<template>
  <see-vehicle-card
    name="Toyota Camry 2.5G"
    plate-no="沪A·D12345"
    driver="Zhang San"
    :mileage="32580"
    :energy-level="68"
    inspection-expiry="2027-03-18"
    insurance-expiry="2027-01-05"
    status="available"
    @onReserve="onReserve"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onReserve = () => console.log('reserve')
const onCopy = (plate) => console.log('copy', plate)
const onClick = () => console.log('click')
</script>
```

When plateNo is empty the plate number and copy button are hidden; when driver, mileage, energyLevel, inspectionExpiry or insuranceExpiry is empty the corresponding row is hidden.

While available, clicking the reserve button emits onReserve; while in use, clicking the report issue button emits onReport and clicking the return button emits onReturn, both with the current status; while reserved, clicking the cancel reservation button emits onCancel with the current status; while in maintenance or offline, clicking the view details button emits onDetail with the current status. None of these button clicks emit onClick; clicking elsewhere on the card emits onClick.

## Copy Plate Number

Clicking the copy button copies the plate number with `uni.setClipboardData` and emits onCopy with the plate number after a successful copy; clicking the copy button does not emit onClick. When isCopyable is false the copy button is hidden, and copyText customizes the copy button text. When isDisabled is true the copy button is hidden and calling the exposed copy does not copy.

## Mileage and Fuel/Battery Level

```vue
<template>
  <see-vehicle-card name="Toyota Camry 2.5G" plate-no="沪A·D12345" :mileage="32580" :energy-level="68" status="available" />
  <see-vehicle-card name="BYD Han EV" plate-no="沪A·E67890" mileage="18,200" :energy-level="42" energy-type="battery" status="inUse" />
  <see-vehicle-card name="VW Passat" plate-no="沪A·G13579" mileage="Unknown" energy-level="In repair" status="maintenance" />
</template>
```

When mileage is a number or a numeric string (thousands separators allowed), it is formatted with thousands separators and suffixed with km; other strings are shown as-is; a mileage of 0 is shown as 0 km.

When energyLevel is a number or a numeric string, it is clamped to 0-100 (rounded to an integer) and shown as a percentage together with a progress bar; at 20% or below the progress bar uses the warning color; other strings are shown as-is without a progress bar. When energyType is battery the label shows "Battery", when it is fuel the label shows "Fuel", and invalid values fall back to fuel.

## In Use and Reserved

```vue
<template>
  <see-vehicle-card name="BYD Han EV" plate-no="沪A·E67890" driver="Li Si" :energy-level="42" energy-type="battery" status="inUse" @onReport="onReport" @onReturn="onReturn" />
  <see-vehicle-card name="Buick GL8" plate-no="沪A·F24680" driver="Wang Wu" status="reserved" @onCancel="onCancel" />
</template>

<script setup>
const onReport = (status) => console.log('report', status)
const onReturn = (status) => console.log('return', status)
const onCancel = (status) => console.log('cancel', status)
</script>
```

The exposed returnVehicle and report emit onReturn and onReport only in the inUse status and when not disabled; the exposed cancel emits onCancel only in the reserved status and when not disabled; the exposed reserve emits onReserve only in the available status and when not disabled. Calling them otherwise emits nothing.

## Status

```vue
<template>
  <see-vehicle-card name="Buick GL8" plate-no="沪A·F24680" driver="Wang Wu" status="reserved" @onCancel="onCancel" />
  <see-vehicle-card name="VW Passat" plate-no="沪A·G13579" status="maintenance" @onDetail="onDetail" />
  <see-vehicle-card name="Honda Accord" plate-no="沪A·H11223" status="offline" @onDetail="onDetail" />
</template>

<script setup>
const onCancel = (status) => console.log('cancel', status)
const onDetail = (status) => console.log('detail', status)
</script>
```

The status label shows "Available" for available, "In use" for inUse, "Reserved" for reserved, "Maintenance" for maintenance and "Offline" for offline. The available status shows a "Reserve" button; the inUse status shows "Report issue" and "Return" buttons; the reserved status shows a "Cancel reservation" button; the maintenance and offline statuses show a "View details" button. An invalid status falls back to available. Use reserveText, returnText, reportText, cancelText and detailText to customize the button texts.

## Hidden Buttons and Disabled

```vue
<template>
  <see-vehicle-card name="Toyota Camry 2.5G" plate-no="沪A·D12345" status="available" :is-show-actions="false" />
  <see-vehicle-card name="Toyota Camry 2.5G" plate-no="沪A·D12345" status="available" is-disabled />
</template>
```

When isShowActions is false the action button area is hidden. When isDisabled is true, the action buttons are greyed out and do not emit events, clicking the card does not emit onClick, and the copy button is hidden.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | `''` | Vehicle brand/model |
| `plateNo` | `string` | `''` | Plate number; hidden when empty |
| `driver` | `string` | `''` | Driver/owner; hidden when empty |
| `mileage` | `string \| number` | `''` | Mileage; numbers and numeric strings are formatted with thousands separators and suffixed with km, other strings are shown as-is; hidden when empty |
| `energyLevel` | `string \| number` | `''` | Fuel/battery level; numbers and numeric strings are clamped to 0-100 and shown as a percentage with a progress bar, other strings are shown as-is; hidden when empty |
| `energyType` | `'fuel' \| 'battery'` | `'fuel'` | Energy type; fuel shows Fuel, battery shows Battery; invalid values fall back to fuel |
| `inspectionExpiry` | `string` | `''` | Inspection expiry date text; hidden when empty |
| `insuranceExpiry` | `string` | `''` | Insurance expiry date text; hidden when empty |
| `status` | `'available' \| 'inUse' \| 'reserved' \| 'maintenance' \| 'offline'` | `'available'` | Status; invalid values fall back to available |
| `reserveText` | `string` | `''` | Custom reserve button text; the built-in text is used when empty |
| `returnText` | `string` | `''` | Custom return button text; the built-in text is used when empty |
| `reportText` | `string` | `''` | Custom report issue button text; the built-in text is used when empty |
| `cancelText` | `string` | `''` | Custom cancel reservation button text; the built-in text is used when empty |
| `detailText` | `string` | `''` | Custom view details button text; the built-in text is used when empty |
| `copyText` | `string` | `''` | Custom copy button text; the built-in text is used when empty |
| `isCopyable` | `boolean` | `true` | Whether to show the copy plate number button |
| `isShowActions` | `boolean` | `true` | Whether to show action buttons (reserve while available, report and return while in use, cancel while reserved, view details while in maintenance or offline) |
| `isDisabled` | `boolean` | `false` | Whether to disable card clicks, copying and the action buttons |
| `ariaLabel` | `string` | `''` | Accessible label; when empty it joins "Vehicle", brand/model, plate number and status text with spaces |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onReserve` | - | Reserve button clicked while available (does not emit onClick; not emitted when disabled) |
| `onReturn` | `status: VehicleCardStatus` | Return button clicked while in use (does not emit onClick; not emitted when disabled) |
| `onReport` | `status: VehicleCardStatus` | Report issue button clicked while in use (does not emit onClick; not emitted when disabled) |
| `onCancel` | `status: VehicleCardStatus` | Cancel reservation button clicked while reserved (does not emit onClick; not emitted when disabled) |
| `onDetail` | `status: VehicleCardStatus` | View details button clicked while in maintenance or offline (does not emit onClick; not emitted when disabled) |
| `onCopy` | `plateNo: string` | Emitted after the plate number is copied successfully (does not emit onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `VehicleCardStatus` | Current status (invalid values fall back to available) |
| `reserve` | `() => void` | Reserve (emits onReserve only while available and not disabled) |
| `returnVehicle` | `() => void` | Return (emits onReturn only while in use and not disabled) |
| `report` | `() => void` | Report (emits onReport only while in use and not disabled) |
| `cancel` | `() => void` | Cancel reservation (emits onCancel only while reserved and not disabled) |
| `copy` | `() => void` | Copy the plate number (does nothing when disabled or not copyable) |
