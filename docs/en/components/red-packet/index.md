---
layout: doc
outline: deep
title: RedPacket
titleTemplate: SeeYouUI - RedPacket
description: SeeYouUI seeRedPacket red packet card
iframeSrc: /pages/seeRedPacket/index
---

# RedPacket

Red packet card: shows the sender, blessing and claimed amount, with unopened/opened/expired/empty status, an open button and red/gold themes. Commonly used for marketing campaigns, holiday red packets and group red packets.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  |  Mini Program  |
| `:-------:` | `:--------:` | :--: | :------------: |
| `✅` | `✅` |  ✅  |       ✅       |

## Basic Usage

```vue
<template>
  <see-red-packet sender="SeeYouUI" expire-text="Valid until 2026-12-31" @onOpen="onOpen" @onClick="onClick" />
</template>

<script setup>
const onOpen = () => console.log('open')
const onClick = () => console.log('click')
<\/script>
```

In the unopened state the open button is shown. Tapping it emits onOpen without emitting onClick; tapping the rest of the card emits onClick. The component does not change status itself; set status to opened from outside after a successful claim. When sender or expireText is empty, the corresponding content is hidden.

## Claimed and Other States

```vue
<template>
  <see-red-packet status="opened" :amount="8.88" theme="gold" sender="Ming" />
  <see-red-packet status="expired" sender="Campaign Center" />
  <see-red-packet status="empty" sender="Friends Group" />
</template>
```

When status is opened, the formatted amount is shown. When it is expired or empty, the corresponding status text is shown and the open button is hidden. An invalid status falls back to unopened, and an invalid theme falls back to red.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `sender` | `string` | `''` | Sender name; hidden when empty |
| `blessing` | `string` | `''` | Blessing; uses the built-in text when empty |
| `amount` | `number` | `0` | Red packet amount (shown when claimed). A value that is not a finite number is shown as 0; a negative amount keeps its minus sign and is grouped by thousands on the absolute value |
| `currency` | `string` | `'¥'` | Currency symbol |
| `decimals` | `number` | `2` | Decimal places. Floored, then clamped to 0 through 4; a value that is not a finite number is treated as 0 |
| `status` | `'unopened' \\| 'opened' \\| 'expired' \\| 'empty'` | `'unopened'` | Status; invalid values fall back to unopened |
| `openText` | `string` | `''` | Open button text; uses the built-in text when empty |
| `expireText` | `string` | `''` | Expiry hint; hidden when empty |
| `theme` | `'red' \\| 'gold'` | `'red'` | Theme; invalid values fall back to red |
| `isDisabled` | `boolean` | `false` | Whether to disable clicks and opening |
| `ariaLabel` | `string` | `''` | Accessibility label; joined from sender, blessing and status text with spaces when empty, plus the amount when claimed |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onOpen` | - | Open button clicked (does not emit onClick; not emitted when disabled) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `RedPacketStatus` | Current status (invalid values fall back to unopened) |
| `formattedAmount` | `string` | Formatted amount (with currency symbol) |
