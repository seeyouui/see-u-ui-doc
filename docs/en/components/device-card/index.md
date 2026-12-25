---
layout: doc
outline: deep
title: DeviceCard
titleTemplate: SeeYouUI - DeviceCard
description: SeeYouUI component library seeDeviceCard device card component
iframeSrc: /pages/seeDeviceCard/index
---

# DeviceCard

Device card: shows the device name, device ID / SN (copyable), room/location, model and firmware, battery and signal levels (progress bars) and last active time. Supports online/offline/fault/upgrading/standby statuses; online and standby show toggle and control buttons, offline and fault show reconnect and diagnose buttons, and upgrading shows a view details button. Useful for smart home, IoT device management and device maintenance lists.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  | Mini Program |
| `:-------:` | `:--------:` | :--: | :----------: |
| `✅` | `✅` |  ✅  |      ✅      |

## Basic Usage

```vue
<template>
  <see-device-card
    name="Living room AC"
    device-id="AC-20261225001"
    location="Living room"
    model="KFR-35GW"
    firmware="v2.3.1"
    :battery="86"
    :signal="72"
    last-active="2026-12-25 20:30"
    status="online"
    @onToggle="onToggle"
    @onControl="onControl"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onToggle = (status) => console.log('toggle', status)
const onControl = (status) => console.log('control', status)
const onCopy = (id) => console.log('copy', id)
const onClick = () => console.log('click')
</script>
```

When deviceId is empty the device ID and copy button are hidden; when location, model, firmware or lastActive is empty the corresponding row is hidden. When battery or signal is empty the corresponding row is hidden; a number or numeric string is clamped to 0-100, rounded and shown as a percentage with a progress bar (the bar uses the low battery / weak signal color at 20% or below); a non-numeric string is shown as is without a progress bar; NaN or a non-finite number is hidden.

While online or standby, clicking the toggle button emits onToggle and clicking the control button emits onControl; while offline or fault, clicking the diagnose button emits onDiagnose and clicking the reconnect button emits onReconnect; while upgrading, clicking the view details button emits onDetail. These events carry the current status, and none of these button clicks emit onClick; clicking elsewhere on the card emits onClick.

## Copy Device ID

Clicking the copy button copies the device ID with `uni.setClipboardData` and emits onCopy with the device ID after a successful copy; clicking the copy button does not emit onClick. When isCopyable is false the copy button is hidden, and copyText customizes the copy button text. When isDisabled is true the copy button is hidden and calling the exposed copy does not copy.

## Status

```vue
<template>
  <see-device-card name="Study lamp" device-id="LP-20261225002" location="Study" :signal="95" status="standby" @onToggle="onToggle" />
  <see-device-card name="Bedroom lock" device-id="LK-20261225003" location="Bedroom" :battery="12" signal="Weak" status="offline" @onReconnect="onReconnect" />
  <see-device-card name="Kitchen smoke alarm" device-id="SM-20261225004" location="Kitchen" :battery="64" status="fault" @onDiagnose="onDiagnose" />
  <see-device-card name="Balcony camera" device-id="CM-20261225005" location="Balcony" firmware="v4.1.0 → v4.2.0" status="upgrading" @onDetail="onDetail" />
</template>

<script setup>
const onToggle = (status) => console.log('toggle', status)
const onReconnect = (status) => console.log('reconnect', status)
const onDiagnose = (status) => console.log('diagnose', status)
const onDetail = (status) => console.log('detail', status)
</script>
```

The status label shows "Online" for online, "Offline" for offline, "Fault" for fault, "Upgrading" for upgrading and "Standby" for standby. The online and standby statuses show "Toggle" and "Control" buttons; the offline and fault statuses show "Diagnose" and "Reconnect" buttons; the upgrading status shows a "View details" button. An invalid status falls back to online. Use toggleText, controlText, reconnectText, diagnoseText and detailText to customize the button texts.

The exposed toggle and control emit onToggle and onControl only while online or standby and not disabled; the exposed reconnect and diagnose emit onReconnect and onDiagnose only while offline or fault and not disabled; calling them otherwise emits nothing.

## Hidden Buttons and Disabled

```vue
<template>
  <see-device-card name="Living room AC" device-id="AC-20261225006" :battery="50" status="online" :is-show-actions="false" />
  <see-device-card name="Living room AC" device-id="AC-20261225006" :battery="50" status="online" is-disabled />
</template>
```

When isShowActions is false the action button area is hidden. When isDisabled is true, the action buttons are greyed out and do not emit events, clicking the card does not emit onClick, and the copy button is hidden.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | `''` | Device name |
| `deviceId` | `string` | `''` | Device ID / SN; hidden when empty |
| `location` | `string` | `''` | Room / location; hidden when empty |
| `model` | `string` | `''` | Device model; hidden when empty |
| `firmware` | `string` | `''` | Firmware version; hidden when empty |
| `battery` | `number \| string` | `''` | Battery level; a number or numeric string is shown as a percentage with a progress bar, clamped to 0-100; a non-numeric string is shown as is; hidden when empty or non-finite |
| `signal` | `number \| string` | `''` | Signal level; a number or numeric string is shown as a percentage with a progress bar, clamped to 0-100; a non-numeric string is shown as is; hidden when empty or non-finite |
| `lastActive` | `string` | `''` | Last active time text; hidden when empty |
| `status` | `'online' \| 'offline' \| 'fault' \| 'upgrading' \| 'standby'` | `'online'` | Status; invalid values fall back to online |
| `toggleText` | `string` | `''` | Custom toggle button text; the built-in text is used when empty |
| `controlText` | `string` | `''` | Custom control button text; the built-in text is used when empty |
| `reconnectText` | `string` | `''` | Custom reconnect button text; the built-in text is used when empty |
| `diagnoseText` | `string` | `''` | Custom diagnose button text; the built-in text is used when empty |
| `detailText` | `string` | `''` | Custom view details button text; the built-in text is used when empty |
| `copyText` | `string` | `''` | Custom copy button text; the built-in text is used when empty |
| `isCopyable` | `boolean` | `true` | Whether to show the copy device ID button |
| `isShowActions` | `boolean` | `true` | Whether to show action buttons (toggle and control while online/standby, diagnose and reconnect while offline/fault, view details while upgrading) |
| `isDisabled` | `boolean` | `false` | Whether to disable card clicks, copying and the action buttons |
| `ariaLabel` | `string` | `''` | Accessible label; when empty it joins "Device", device name, device ID and status text with spaces |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onToggle` | `status: DeviceCardStatus` | Toggle button clicked while online or standby (does not emit onClick; not emitted when disabled) |
| `onControl` | `status: DeviceCardStatus` | Control button clicked while online or standby (does not emit onClick; not emitted when disabled) |
| `onReconnect` | `status: DeviceCardStatus` | Reconnect button clicked while offline or fault (does not emit onClick; not emitted when disabled) |
| `onDiagnose` | `status: DeviceCardStatus` | Diagnose button clicked while offline or fault (does not emit onClick; not emitted when disabled) |
| `onDetail` | `status: DeviceCardStatus` | View details button clicked while upgrading (does not emit onClick; not emitted when disabled) |
| `onCopy` | `deviceId: string` | Emitted after the device ID is copied successfully (does not emit onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `DeviceCardStatus` | Current status (invalid values fall back to online) |
| `toggle` | `() => void` | Toggle (emits onToggle only while online or standby and not disabled) |
| `control` | `() => void` | Control (emits onControl only while online or standby and not disabled) |
| `reconnect` | `() => void` | Reconnect (emits onReconnect only while offline or fault and not disabled) |
| `diagnose` | `() => void` | Diagnose (emits onDiagnose only while offline or fault and not disabled) |
| `copy` | `() => void` | Copy the device ID (does nothing when disabled or not copyable) |
