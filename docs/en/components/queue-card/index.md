---
layout: doc
outline: deep
title: QueueCard
titleTemplate: SeeYouUI - QueueCard
description: SeeYouUI seeQueueCard queue card
iframeSrc: /pages/seeQueueCard/index
---

# QueueCard

Queue ticket card: shows the store, my number, queue type, number of parties ahead, estimated wait in minutes, the number now being served and a tip, with waiting/called/passed/done status and cancel queue and refresh buttons. Commonly used for restaurant queues, hospital calling and government service halls.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  |  Mini Program  |
| `:-------:` | `:--------:` | :--: | :------------: |
| `✅` | `✅` |  ✅  |       ✅       |

## Basic Usage

```vue
<template>
  <see-queue-card
    store-name="Haidilao Jing'an Store"
    queue-no="A128"
    type-text="Small table 1-2"
    current-no="A120"
    :ahead="8"
    :wait-minutes="25"
    tip-text="Please take a new number if missed"
    @onCancel="onCancel"
    @onRefresh="onRefresh"
    @onClick="onClick"
  />
</template>

<script setup>
const onCancel = () => console.log('cancel')
const onRefresh = () => console.log('refresh')
const onClick = () => console.log('click')
<\/script>
```

When queueNo is empty the number shows -. The queue type is hidden when typeText is empty, and the tip row is hidden when both currentNo and tipText are empty. Tapping cancel queue emits onCancel and tapping refresh emits onRefresh; neither emits onClick. Tapping the rest of the card emits onClick. The component does not fetch queue data itself; update ahead, waitMinutes and currentNo in onRefresh.

## Status

```vue
<template>
  <see-queue-card store-name="Citizen Service Center" queue-no="B036" current-no="B036" status="called" tip-text="Please go to window 3" />
  <see-queue-card store-name="Dental Hospital" queue-no="C012" current-no="C015" status="passed" />
  <see-queue-card store-name="Bank Branch" queue-no="D088" status="done" :is-show-refresh="false" />
</template>
```

The cancel queue button is shown only in the waiting or called status when the card is not disabled. It is hidden in the passed and done states. An invalid status falls back to waiting. Use statusText to customize the status text.

## Hiding Buttons and Disabling

```vue
<template>
  <see-queue-card store-name="Haidilao Jing'an Store" queue-no="A128" :is-show-cancel="false" />
  <see-queue-card store-name="Haidilao Jing'an Store" queue-no="A128" is-disabled />
</template>
```

isShowCancel and isShowRefresh hide each button separately; when both buttons are hidden the action area is not rendered. When isDisabled is true the action area is hidden and tapping the card does not emit onClick.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `storeName` | `string` | `''` | Store name |
| `queueNo` | `string` | `''` | My queue number; shows - when empty |
| `typeText` | `string` | `''` | Queue type description (such as small table 1-2); hidden when empty |
| `currentNo` | `string` | `''` | Number now being served; hidden when empty |
| `ahead` | `number` | `0` | Parties ahead. Floored and clamped to 0 or more; a value that is not a finite number is treated as 0 |
| `waitMinutes` | `number` | `0` | Estimated wait in minutes. Floored and clamped to 0 or more; a value that is not a finite number is treated as 0 |
| `tipText` | `string` | `''` | Tip text; hidden when empty |
| `status` | `'waiting' \\| 'called' \\| 'passed' \\| 'done'` | `'waiting'` | Status; invalid values fall back to waiting |
| `statusText` | `string` | `''` | Custom status text; uses the built-in text for the status when empty |
| `cancelText` | `string` | `''` | Cancel button text; uses the built-in text when empty |
| `refreshText` | `string` | `''` | Refresh button text; uses the built-in text when empty |
| `isShowCancel` | `boolean` | `true` | Whether to show the cancel button |
| `isShowRefresh` | `boolean` | `true` | Whether to show the refresh button |
| `isDisabled` | `boolean` | `false` | Whether to disable clicks and hide the action buttons |
| `ariaLabel` | `string` | `''` | Accessibility label; joined from the queue title, store name, number and status text with spaces when empty |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onCancel` | - | Cancel queue button clicked (does not emit onClick) |
| `onRefresh` | - | Refresh button clicked (does not emit onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `QueueCardStatus` | Current status (invalid values fall back to waiting) |
| `ahead` | `number` | Parties ahead (floored, 0 or more) |
| `waitMinutes` | `number` | Estimated wait in minutes (floored, 0 or more) |
