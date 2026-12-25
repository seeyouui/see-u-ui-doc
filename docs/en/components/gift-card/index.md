---
layout: doc
outline: deep
title: GiftCard
titleTemplate: SeeYouUI - GiftCard
description: SeeYouUI seeGiftCard gift card
iframeSrc: /pages/seeGiftCard/index
---

# GiftCard

Gift card: shows the gift card name, card number (middle digits can be masked), balance, face value, expiry and status (available/used/expired), with a use button and red/blue/dark themes. Commonly used in gift card wallets and stored-value card lists.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Basic Usage

```vue
<template>
  <see-gift-card
    title="See Gift Card"
    card-no="6228000012345678"
    :balance="200"
    :face-value="500"
    expire-text="Valid until 2027-12-31"
    @onUse="onUse"
    @onClick="onClick"
  />
</template>

<script setup>
const onUse = () => console.log('use')
const onClick = () => console.log('click')
</script>
```

By default the middle of the card number is masked, keeping only the first 4 and last 4 digits, and digits are grouped by four. Set `:is-masked="false"` to show the full card number. If the card number is 8 characters or shorter after spaces are removed, the full number is shown even when `isMasked` is `true`. Tapping the use button emits `onUse` and does not emit `onClick`.

## Status and Theme

```vue
<template>
  <see-gift-card theme="blue" card-no="6228000011112222" :balance="0" status="used" />
  <see-gift-card theme="dark" card-no="6228000087654321" :balance="50" status="expired" :is-masked="false" />
</template>
```

When the status is `used` or `expired`, the card is greyed out and the use button is hidden.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| title | `string` | `''` | Gift card name; uses the built-in text when empty |
| cardNo | `string` | `''` | Card number |
| isMasked | `boolean` | `true` | Whether to mask the middle of the card number (keeps the first 4 and last 4 digits). If the number is 8 characters or shorter after spaces are removed, the full number is shown even when this is `true` |
| balance | `number` | `0` | Balance. A value that is not a finite number is treated as 0 |
| faceValue | `number` | `0` | Face value; shown when greater than 0. A value that is not a finite number is treated as 0, so it is not shown |
| currency | `string` | `'¥'` | Currency symbol |
| decimals | `number` | `2` | Decimal places. Floored, then clamped to 0 through 4; a value that is not a finite number is treated as 0 |
| expireText | `string` | `''` | Expiry description |
| status | `'available' \| 'used' \| 'expired'` | `'available'` | Status; invalid values fall back to available |
| statusText | `string` | `''` | Custom status text; uses the built-in text for status when empty |
| isUsable | `boolean` | `true` | Whether to show the use button (only when available) |
| useText | `string` | `''` | Use button text; uses the built-in text when empty |
| theme | `'red' \| 'blue' \| 'dark'` | `'red'` | Theme; invalid values fall back to red |
| isDisabled | `boolean` | `false` | Whether to disable clicks and the use button |
| ariaLabel | `string` | `''` | Accessibility label; joined from name, balance and status with spaces when empty |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| onClick | - | Card clicked (not emitted when disabled) |
| onUse | - | Use button clicked (does not emit onClick; not emitted when disabled) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| displayCardNo | `string` | Displayed card number (may be masked) |
| formattedBalance | `string` | Formatted balance (with currency symbol) |
| statusLabel | `string` | Current status text |
