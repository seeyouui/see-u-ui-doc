---
layout: doc
outline: deep
title: Wallet
titleTemplate: SeeYouUI - Wallet
description: SeeYouUI seeWallet wallet card
iframeSrc: /pages/seeWallet/index
---

# Wallet

Wallet card: shows the balance, frozen amount and points, with a hide/show amount toggle, recharge and withdraw buttons, and primary/dark themes. Commonly used in profile and asset pages.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  |  Mini Program  |
| `:-------:` | `:--------:` | :--: | :------------: |
| `✅` | `✅` |  ✅  |       ✅       |

## Basic Usage

```vue
<template>
  <see-wallet :balance="12345.6" :frozen="200" :points="8600" @onRecharge="onRecharge" @onWithdraw="onWithdraw" />
</template>

<script setup>
const onRecharge = () => console.log('recharge')
const onWithdraw = () => console.log('withdraw')
<\/script>
```

When frozen or points is not passed, the corresponding stat is hidden. Tapping the recharge or withdraw button emits onRecharge or onWithdraw without emitting onClick. Tapping the hide/show button toggles the amount visibility and emits onToggleHidden, also without emitting onClick.

## Hidden Amount and Theme

```vue
<template>
  <see-wallet theme="dark" :balance="520" :frozen="0" is-hidden @onToggleHidden="onToggleHidden" />
  <see-wallet :balance="88" :is-rechargeable="false" :is-withdrawable="false" :is-hideable="false" />
</template>

<script setup>
const onToggleHidden = (hidden) => console.log(hidden)
<\/script>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | `''` | Title; uses the built-in text when empty |
| `balance` | `number` | `0` | Balance. A value that is not a finite number is treated as 0 |
| `frozen` | `number` | - | Frozen amount; hidden when not passed. When shown, a value that is not a finite number is treated as 0 |
| `points` | `number` | - | Points; hidden when not passed. Displayed value is floored, and a negative value is shown as 0 |
| `currency` | `string` | `'¥'` | Currency symbol |
| `decimals` | `number` | `2` | Decimal places. Floored, then clamped to 0 through 4; a value that is not a finite number is treated as 0 |
| `isHidden` | `boolean` | `false` | Whether amounts are hidden (initial value, synced when changed) |
| `isHideable` | `boolean` | `true` | Whether to show the hide/show amount button |
| `isRechargeable` | `boolean` | `true` | Whether to show the recharge button |
| `isWithdrawable` | `boolean` | `true` | Whether to show the withdraw button |
| `rechargeText` | `string` | `''` | Recharge button text; uses the built-in text when empty |
| `withdrawText` | `string` | `''` | Withdraw button text; uses the built-in text when empty |
| `theme` | `'primary' \\| 'dark'` | `'primary'` | Theme; invalid values fall back to primary |
| `isDisabled` | `boolean` | `false` | Whether to disable clicks and buttons |
| `ariaLabel` | `string` | `''` | Accessibility label; joined from title and the displayed balance with a space when empty |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onRecharge` | - | Recharge button clicked (does not emit onClick; not emitted when disabled) |
| `onWithdraw` | - | Withdraw button clicked (does not emit onClick; not emitted when disabled) |
| `onToggleHidden` | `(hidden: boolean)` | Emitted after the hide/show button is clicked, with the new hidden state (does not emit onClick; not emitted when disabled) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `formattedBalance` | `string` | Formatted balance (with currency symbol, unaffected by hiding) |
| `isHidden` | `boolean` | Whether amounts are currently hidden |
| `toggleHidden` | `() => void` | Toggle hiding/showing amounts |
