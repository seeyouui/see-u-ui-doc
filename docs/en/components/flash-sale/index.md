---
layout: doc
outline: deep
title: FlashSale
titleTemplate: SeeYouUI - FlashSale
description: SeeYouUI seeFlashSale flash sale card
iframeSrc: /pages/seeFlashSale/index
---

# FlashSale

Flash sale product card: shows the product image, title, sale price, original price, sold progress, time hint and buy button, with upcoming/ongoing/soldout/ended status. Commonly used in flash sale venues and limited-time offer lists.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  |  Mini Program  |
| `:-------:` | `:--------:` | :--: | :------------: |
| `✅` | `✅` |  ✅  |       ✅       |

## Basic Usage

```vue
<template>
  <see-flash-sale
    title="Wireless Earbuds"
    :price="99"
    :origin-price="299"
    :sold="68"
    :total="100"
    time-text="Ends in 01:23:45"
    @onBuy="onBuy"
    @onClick="onClick"
  />
</template>

<script setup>
const onBuy = () => console.log('buy')
const onClick = () => console.log('click')
<\/script>
```

The sold progress is sold / total, clamped between 0 and 100. When total is 0 the progress is 0 (100 when sold out). Tapping the buy button emits onBuy without emitting onClick; tapping the rest of the card emits onClick. The original price is hidden when originPrice is 0, and a placeholder is shown when image is empty. The component has no built-in countdown; update timeText with CountDown if needed.

## Status

```vue
<template>
  <see-flash-sale title="Smart Watch" status="upcoming" :price="499" :origin-price="899" time-text="Starts in 02:00:00" />
  <see-flash-sale title="Thermos" status="soldout" :price="19.9" :origin-price="59" :sold="100" :total="100" />
  <see-flash-sale title="Power Bank" status="ended" :price="79" :sold="40" :total="80" />
</template>
```

The buy button is clickable only when the status is ongoing and the card is not disabled. In the upcoming, soldout and ended states the button is greyed out and does not emit onBuy, and its text uses the built-in text for that status. An invalid status falls back to ongoing.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | `''` | Product title |
| `image` | `string` | `''` | Product image URL; a placeholder is shown when empty |
| `price` | `number` | `0` | Sale price |
| `originPrice` | `number` | `0` | Original price; hidden when 0 or less |
| `currency` | `string` | `'¥'` | Currency symbol |
| `decimals` | `number` | `2` | Decimal places. Floored, then clamped to 0 through 4; a value that is not a finite number is treated as 0 |
| `sold` | `number` | `0` | Sold quantity. A negative value is treated as 0 for progress; a value that is not a finite number is treated as 0 |
| `total` | `number` | `0` | Total stock. When 0 or less, progress is 100 in the soldout status and 0 otherwise |
| `timeText` | `string` | `''` | Countdown or time hint text; hidden when empty |
| `status` | `'upcoming' \\| 'ongoing' \\| 'soldout' \\| 'ended'` | `'ongoing'` | Status; invalid values fall back to ongoing |
| `buttonText` | `string` | `''` | Button text; uses the built-in text for the status when empty |
| `isShowProgress` | `boolean` | `true` | Whether to show the sold progress |
| `isDisabled` | `boolean` | `false` | Whether to disable clicks and the button |
| `ariaLabel` | `string` | `''` | Accessibility label; joined from the flash sale title, product title and sale price with spaces when empty |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onBuy` | - | Buy button clicked (only emitted when ongoing and not disabled; does not emit onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `FlashSaleStatus` | Current status (invalid values fall back to ongoing) |
| `percent` | `number` | Sold percentage (integer from 0 to 100) |
| `formattedPrice` | `string` | Formatted sale price (with currency symbol) |
