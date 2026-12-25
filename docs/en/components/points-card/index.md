---
layout: doc
outline: deep
title: PointsCard
titleTemplate: SeeYouUI - PointsCard
description: SeeYouUI component library seePointsCard points card component
iframeSrc: /pages/seePointsCard/index
---

# PointsCard

Points card: shows available points, member level, expiring points and an expiry tip, supports upgrade progress, active/frozen/expired statuses, and detail and redeem buttons, commonly used in member centers, points malls and points account pages.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  |  Mini Program  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## Basic Usage

```vue
<template>
  <see-points-card
    :points="12800"
    level-text="黄金会员"
    :expiring-points="300"
    expire-text="2026-12-31 到期"
    :next-level-points="20000"
    @onRedeem="onRedeem"
    @onDetail="onDetail"
    @onClick="onClick"
  />
</template>

<script setup>
const onRedeem = (points) => console.log('redeem', points)
const onDetail = () => console.log('detail')
const onClick = () => console.log('click')
</script>
```

When title is empty, the built-in text "My Points" is shown. The level row is hidden when levelText is empty; the expiring row is hidden when expiringPoints normalizes to 0; the expiry tip is hidden when expireText is empty.

Clicking the redeem button emits onRedeem with the normalized available points; clicking the detail button emits onDetail; neither button emits onClick. Clicking the rest of the card emits onClick.

## Value and Progress Rules

- points, expiringPoints and nextLevelPoints are converted to numbers, then floored and clamped to 0 or more; a value that is not a finite number (such as NaN or Infinity) is treated as 0.
- Points are displayed with a comma as the thousands separator, for example 12800 is shown as 12,800.
- The upgrade progress bar is shown when nextLevelPoints is greater than 0. The percentage equals available points / nextLevelPoints × 100, floored and clamped between 0 and 100.
- When available points are less than nextLevelPoints, the progress text is "{count} pts to next level"; when available points are greater than or equal to nextLevelPoints, the progress text is "Next level reached".

## Status

```vue
<template>
  <see-points-card :points="5600" level-text="白银会员" status="frozen" />
  <see-points-card :points="0" expire-text="2026-12-01 已过期" status="expired" />
</template>
```

The status tag follows the status: active shows "Active", frozen shows "Frozen", and expired shows "Expired". In the frozen and expired statuses the redeem button is greyed out and clicking it does not emit onRedeem, while the detail button can still be clicked. An invalid status falls back to active. Use redeemText and detailText to customize the button texts.

## Hidden Buttons and Disabled

```vue
<template>
  <see-points-card :points="800" :is-show-redeem="false" />
  <see-points-card :points="800" :next-level-points="1000" is-disabled />
</template>
```

isShowRedeem and isShowDetail control the redeem and detail buttons; when both are false the footer button area is hidden. When isDisabled is true, both buttons are greyed out and clicking them emits nothing, and clicking the card does not emit onClick.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | `''` | Title; shows the built-in text "My Points" when empty |
| `points` | `number \| string` | `0` | Available points. Floored and clamped to 0 or more; a value that is not a finite number is treated as 0 |
| `levelText` | `string` | `''` | Member level text; hidden when empty |
| `expiringPoints` | `number \| string` | `0` | Expiring points. Floored and clamped to 0 or more; a value that is not a finite number is treated as 0; hidden when 0 |
| `expireText` | `string` | `''` | Expiry tip text; hidden when empty |
| `nextLevelPoints` | `number \| string` | `0` | Points required for the next level. Floored and clamped to 0 or more; a value that is not a finite number is treated as 0; the upgrade progress is shown when greater than 0 |
| `status` | `'active' \| 'frozen' \| 'expired'` | `'active'` | Status; invalid values fall back to active |
| `redeemText` | `string` | `''` | Custom redeem button text; uses the built-in text when empty |
| `detailText` | `string` | `''` | Custom detail button text; uses the built-in text when empty |
| `isShowRedeem` | `boolean` | `true` | Whether to show the redeem button |
| `isShowDetail` | `boolean` | `true` | Whether to show the detail button |
| `isDisabled` | `boolean` | `false` | Whether to disable clicks and buttons |
| `ariaLabel` | `string` | `''` | Accessibility label; joined from the title, formatted points, points unit and status text with spaces when empty |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `onClick` | - | Card clicked (not emitted when disabled) |
| `onRedeem` | `points: number` | Redeem button clicked (does not emit onClick; not emitted when frozen, expired or disabled) |
| `onDetail` | - | Detail button clicked (does not emit onClick; not emitted when disabled) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `status` | `PointsCardStatus` | Current status (invalid values fall back to active) |
| `points` | `number` | Normalized available points |
| `expiringPoints` | `number` | Normalized expiring points |
| `percent` | `number` | Upgrade progress percentage (0-100, 0 when the next level points are not set) |
