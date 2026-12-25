---
layout: doc
outline: deep
title: GroupBuy
titleTemplate: SeeYouUI - GroupBuy
description: SeeYouUI seeGroupBuy group buy card
iframeSrc: /pages/seeGroupBuy/index
---

# GroupBuy

Group buy product card: shows the product image, title, group price, original price, group size, member avatars, remaining member count, time hint and join button, with ongoing/success/failed/ended status. Commonly used in group buy campaigns and social commerce lists.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  |  Mini Program  |
| `:-------:` | `:--------:` | :--: | :------------: |
| `✅` | `✅` |  ✅  |       ✅       |

## Basic Usage

```vue
<template>
  <see-group-buy
    title="Nut Gift Box"
    :price="59"
    :origin-price="99"
    :group-size="3"
    :joined="2"
    time-text="02:10:00 left"
    @onJoin="onJoin"
    @onClick="onClick"
  />
</template>

<script setup>
const onJoin = () => console.log('join')
const onClick = () => console.log('click')
<\/script>
```

The remaining count is groupSize - joined. Tapping the join button emits onJoin without emitting onClick; tapping the rest of the card emits onClick. The original price is hidden when originPrice is 0, and a placeholder is shown when image is empty. The component has no built-in countdown; update timeText with CountDown if needed.

## Member Avatars

```vue
<template>
  <see-group-buy title="Cotton Bedding Set" :price="129" :group-size="5" :joined="3" :avatars="avatars" />
  <see-group-buy title="Cotton Bedding Set" :price="129" :group-size="5" :joined="3" :is-show-avatars="false" />
</template>

<script setup>
const avatars = ['/static/a.png', '/static/b.png', '/static/c.png']
<\/script>
```

The number of avatar slots equals the group size, capped at 5. The first joined slots are shown as joined members; a slot shows the avatar image when avatars provides a URL for it, otherwise it is filled. The remaining slots show a dashed + placeholder.

## Status

```vue
<template>
  <see-group-buy title="Thermos" status="success" :price="19.9" :group-size="2" :joined="2" />
  <see-group-buy title="Bluetooth Speaker" status="failed" :price="89" :group-size="3" :joined="1" />
  <see-group-buy title="Power Bank" status="ended" :price="79" :group-size="4" :joined="2" />
</template>
```

The join button is clickable only when the status is ongoing and the card is not disabled. In the success, failed and ended states the button is greyed out and does not emit onJoin, and its text uses the built-in text for that status. In the success state the remaining count is 0. An invalid status falls back to ongoing.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | `''` | Product title |
| `image` | `string` | `''` | Product image URL; a placeholder is shown when empty |
| `price` | `number` | `0` | Group price; a value that is not a finite number is treated as 0 |
| `originPrice` | `number` | `0` | Original price; hidden when 0 or less |
| `currency` | `string` | `'¥'` | Currency symbol |
| `decimals` | `number` | `2` | Decimal places. Floored, then clamped to 0 through 4; a value that is not a finite number is treated as 0 |
| `groupSize` | `number` | `2` | Members required to form the group. Floored; a value below 1 or not a finite number is treated as 1 |
| `joined` | `number` | `0` | Joined members. Floored and clamped between 0 and groupSize; a value that is not a finite number is treated as 0 |
| `avatars` | `string[]` | `[]` | Avatar URLs of joined members; treated as an empty array when not an array |
| `timeText` | `string` | `''` | Countdown or time hint text; hidden when empty |
| `status` | `'ongoing' \\| 'success' \\| 'failed' \\| 'ended'` | `'ongoing'` | Status; invalid values fall back to ongoing |
| `buttonText` | `string` | `''` | Button text; uses the built-in text for the status when empty |
| `isShowAvatars` | `boolean` | `true` | Whether to show member avatars |
| `isDisabled` | `boolean` | `false` | Whether to disable clicks and the button |
| `ariaLabel` | `string` | `''` | Accessibility label; joined from the group buy title, product title, group price and remaining text with spaces when empty |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onJoin` | - | Join button clicked (only emitted when ongoing and not disabled; does not emit onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `GroupBuyStatus` | Current status (invalid values fall back to ongoing) |
| `remaining` | `number` | Remaining members needed (0 when the group is formed) |
| `formattedPrice` | `string` | Formatted group price (with currency symbol) |
