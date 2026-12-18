---
layout: doc
outline: deep
title: SwipeAction
titleTemplate: SeeYouUI - SwipeAction
description: SeeYouUI component see-swipe-action
iframeSrc: /pages/seeSwipeAction/index
---

# SwipeAction

A swipeable list item that reveals action buttons on the left or right side. Commonly used in message lists and item management.

## Basic Usage

```vue
<script setup>
const leftActions = [
  { text: 'Read', value: 'read', background: '#07c160' },
]
const rightActions = [
  { text: 'Delete', value: 'delete', background: '#ee0a24' },
]
</script>

<template>
  <see-swipe-action
    :left-actions="leftActions"
    :right-actions="rightActions"
    @on-click="onAction"
  >
    <view class="item">Swipe me left or right</view>
  </see-swipe-action>
</template>
```

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| leftActions | Left swipe action buttons | `SwipeActionItem[]` | `[]` |
| rightActions | Right swipe action buttons | `SwipeActionItem[]` | `[]` |
| isDisabled | Whether swiping is disabled | `boolean` | `false` |
| threshold | Open threshold ratio of button width | `number` | `0.3` |
| swipeWidth | Swipe distance in px (`0` = auto-calculated) | `number` | `0` |
| isCloseOnClick | Whether to auto-close after clicking an action button | `boolean` | `true` |
| isCloseOnTouchOutside | Whether touching outside closes the item | `boolean` | `true` |
| name | Identifier used for group mutual exclusion | `string \| number` | `''` |
| isAnimated | Whether to enable spring-back animation | `boolean` | `true` |

### SwipeActionItem

| Field | Description | Type | Default |
|-------|-------------|------|---------|
| text | Button label | `string` | `-` |
| style | Preset button style | `'default' \| 'primary' \| 'danger' \| 'success' \| 'warning'` | `'default'` |
| background | Custom background color | `string` | `-` |
| color | Custom text color | `string` | `-` |
| width | Button width | `number` | `-` |
| icon | Button icon name | `string` | `-` |
| isDisabled | Whether this button is disabled | `boolean` | `false` |

### Events

| Event | Description | Callback Parameters |
|-------|-------------|---------------------|
| onClick | Triggered when an action button is clicked | `(action: SwipeActionItem, index: number, side: 'left' \| 'right')` |
| onOpen | Triggered when swiped open | `(side: 'left' \| 'right')` |
| onClose | Triggered when closed | `-` |

### Expose

| Method | Description | Type |
|--------|-------------|------|
| open | Programmatically open the left or right actions | `(side?: 'left' \| 'right') => void` |
| close | Close open actions | `() => void` |
| toggle | Toggle open/close state for the given side | `(side?: 'left' \| 'right') => void` |

### Platform Notes

| Feature | WeChat Mini Program | H5 | App |
|---------|---------------------|----|-----|
| leftActions | Supported | Supported | Supported |
| rightActions | Supported | Supported | Supported |
| threshold | Supported | Supported | Supported |
| isAnimated | Supported | Supported | Supported |
| name (group mutual exclusion) | Supported | Supported | Supported |
