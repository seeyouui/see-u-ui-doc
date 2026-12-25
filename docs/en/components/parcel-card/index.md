---
layout: doc
outline: deep
title: ParcelCard
titleTemplate: SeeYouUI - ParcelCard
description: SeeYouUI component library seeParcelCard parcel card component
iframeSrc: /pages/seeParcelCard/index
---

# ParcelCard

Parcel card: shows the courier name, tracking number (copyable), pickup code, locker/station location, recipient, arrival time and overdue time. Supports inTransit/arrived/pickedUp/overdue/returned statuses; the inTransit status shows a track button, the arrived and overdue statuses show show code and pick up buttons, and the pickedUp and returned statuses show a view details button. Useful for parcel locker pickup, station collection and parcel tracking lists.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  | Mini Program |
| `:-------:` | `:--------:` | :--: | :----------: |
| `✅` | `✅` |  ✅  |      ✅      |

## Basic Usage

```vue
<template>
  <see-parcel-card
    courier="SF Express"
    tracking-no="SF1234567890123"
    pickup-code="8-2-1605"
    location="Building 1 lobby, locker A, cell 12"
    recipient="Zhang San"
    arrival-time="2026-12-25 10:20"
    overdue-time="2026-12-27 10:20"
    status="arrived"
    @onShowCode="onShowCode"
    @onPickup="onPickup"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onShowCode = (status) => console.log('showCode', status)
const onPickup = (status) => console.log('pickup', status)
const onCopy = (no) => console.log('copy', no)
const onClick = () => console.log('click')
</script>
```

When trackingNo is empty the tracking number and copy button are hidden; when pickupCode, location, recipient, arrivalTime or overdueTime is empty the corresponding row is hidden.

While in transit, clicking the track button emits onTrack with the current status; while arrived or overdue, clicking the show code button emits onShowCode and clicking the pick up button emits onPickup, both with the current status; while picked up or returned, clicking the view details button emits onDetail with the current status. None of these button clicks emit onClick; clicking elsewhere on the card emits onClick.

## Copy Tracking Number

Clicking the copy button copies the tracking number with `uni.setClipboardData` and emits onCopy with the tracking number after a successful copy; clicking the copy button does not emit onClick. When isCopyable is false the copy button is hidden, and copyText customizes the copy button text. When isDisabled is true the copy button is hidden and calling the exposed copy does not copy.

## In Transit

```vue
<template>
  <see-parcel-card courier="ZTO Express" tracking-no="ZT9876543210987" recipient="Li Si" status="inTransit" @onTrack="onTrack" />
</template>

<script setup>
const onTrack = (status) => console.log('track', status)
</script>
```

The exposed track emits onTrack only in the inTransit status and when not disabled; calling it otherwise emits nothing.

## Status

```vue
<template>
  <see-parcel-card courier="YTO Express" tracking-no="YT5566778899001" pickup-code="3-5-0812" status="overdue" @onShowCode="onShowCode" @onPickup="onPickup" />
  <see-parcel-card courier="JD Logistics" tracking-no="JD0011223344556" status="pickedUp" @onDetail="onDetail" />
  <see-parcel-card courier="Yunda Express" tracking-no="YD6677889900112" status="returned" @onDetail="onDetail" />
</template>

<script setup>
const onShowCode = (status) => console.log('showCode', status)
const onPickup = (status) => console.log('pickup', status)
const onDetail = (status) => console.log('detail', status)
</script>
```

The status label shows "In transit" for inTransit, "Ready for pickup" for arrived, "Picked up" for pickedUp, "Overdue" for overdue and "Returned" for returned. While overdue, the pickup code and overdue time use the warning color. The inTransit status shows a "Track" button; the arrived and overdue statuses show "Show code" and "Pick up" buttons; the pickedUp and returned statuses show a "View details" button. An invalid status falls back to inTransit. Use trackText, showCodeText, pickupText and detailText to customize the button texts.

The exposed showCode and pickup emit onShowCode and onPickup only while arrived or overdue and not disabled; calling them otherwise emits nothing.

## Hidden Buttons and Disabled

```vue
<template>
  <see-parcel-card courier="SF Express" tracking-no="SF1234567890124" status="arrived" :is-show-actions="false" />
  <see-parcel-card courier="SF Express" tracking-no="SF1234567890124" status="arrived" is-disabled />
</template>
```

When isShowActions is false the action button area is hidden. When isDisabled is true, the action buttons are greyed out and do not emit events, clicking the card does not emit onClick, and the copy button is hidden.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `courier` | `string` | `''` | Courier name |
| `trackingNo` | `string` | `''` | Tracking number; hidden when empty |
| `pickupCode` | `string` | `''` | Pickup code; hidden when empty |
| `location` | `string` | `''` | Locker/station location; hidden when empty |
| `recipient` | `string` | `''` | Recipient; hidden when empty |
| `arrivalTime` | `string` | `''` | Arrival time text; hidden when empty |
| `overdueTime` | `string` | `''` | Overdue/deadline time text; hidden when empty |
| `status` | `'inTransit' \| 'arrived' \| 'pickedUp' \| 'overdue' \| 'returned'` | `'inTransit'` | Status; invalid values fall back to inTransit |
| `trackText` | `string` | `''` | Custom track button text; the built-in text is used when empty |
| `pickupText` | `string` | `''` | Custom pick up button text; the built-in text is used when empty |
| `showCodeText` | `string` | `''` | Custom show code button text; the built-in text is used when empty |
| `detailText` | `string` | `''` | Custom view details button text; the built-in text is used when empty |
| `copyText` | `string` | `''` | Custom copy button text; the built-in text is used when empty |
| `isCopyable` | `boolean` | `true` | Whether to show the copy tracking number button |
| `isShowActions` | `boolean` | `true` | Whether to show action buttons (track while in transit, show code and pick up while arrived or overdue, view details while picked up or returned) |
| `isDisabled` | `boolean` | `false` | Whether to disable card clicks, copying and the action buttons |
| `ariaLabel` | `string` | `''` | Accessible label; when empty it joins "Parcel", courier, tracking number and status text with spaces |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onTrack` | `status: ParcelCardStatus` | Track button clicked while in transit (does not emit onClick; not emitted when disabled) |
| `onPickup` | `status: ParcelCardStatus` | Pick up button clicked while arrived or overdue (does not emit onClick; not emitted when disabled) |
| `onShowCode` | `status: ParcelCardStatus` | Show code button clicked while arrived or overdue (does not emit onClick; not emitted when disabled) |
| `onDetail` | `status: ParcelCardStatus` | View details button clicked while picked up or returned (does not emit onClick; not emitted when disabled) |
| `onCopy` | `trackingNo: string` | Emitted after the tracking number is copied successfully (does not emit onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `ParcelCardStatus` | Current status (invalid values fall back to inTransit) |
| `track` | `() => void` | Track (emits onTrack only while in transit and not disabled) |
| `pickup` | `() => void` | Pick up (emits onPickup only while arrived or overdue and not disabled) |
| `showCode` | `() => void` | Show code (emits onShowCode only while arrived or overdue and not disabled) |
| `copy` | `() => void` | Copy the tracking number (does nothing when disabled or not copyable) |
