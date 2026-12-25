---
layout: doc
outline: deep
title: MemberCard
titleTemplate: SeeYouUI - MemberCard
description: SeeYouUI seeMemberCard membership card
iframeSrc: /pages/seeMemberCard/index
---

# MemberCard

Membership card: shows the member level, nickname or card number, points, growth progress toward the next level and validity, with an action button and three themes (gold / dark / primary). Commonly used on member centers and profile pages.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Basic Usage

```vue
<template>
  <see-member-card
    level="Gold Member"
    name="See User"
    :points="2680"
    :growth="680"
    :next-growth="1000"
    expire-text="Valid until 2027-12-31"
    @onAction="onBenefits"
  />
</template>

<script setup>
const onBenefits = () => console.log('benefits')
</script>
```

## Themes

```vue
<template>
  <see-member-card
    theme="dark"
    level="Black Gold Member"
    name="VIP 0001"
    :points="12000"
    :growth="1000"
    :next-growth="1000"
    growth-text="Highest level reached"
  />
  <see-member-card theme="primary" name="See User" :points="320" :is-action="false" />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| level | `string` | `''` | Member level name. Empty uses the built-in "Member" |
| name | `string` | `''` | Member nickname or card number |
| points | `number` | `0` | Current points (shown with thousands separators). A value that is not a finite number is treated as 0 |
| pointsLabel | `string` | `''` | Points label. Empty uses the built-in "Points" |
| growth | `number` | `0` | Current growth value. A value that is not a finite number is treated as 0 |
| nextGrowth | `number` | `0` | Growth needed for the next level. Values of 0 or less hide the progress. A value that is not a finite number is treated as 0 |
| growthText | `string` | `''` | Growth description. Empty shows "Growth growth/nextGrowth" when nextGrowth is above 0 |
| expireText | `string` | `''` | Validity text |
| isAction | `boolean` | `true` | Show the action button |
| actionText | `string` | `''` | Action button text. Empty uses the built-in "Benefits" |
| theme | `'gold' \| 'dark' \| 'primary'` | `'gold'` | Theme. Unknown values fall back to gold |
| isDisabled | `boolean` | `false` | Disable card click and the action button |
| ariaLabel | `string` | `''` | Accessible label. Empty joins the level, name and points |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| onClick | - | Card clicked (not emitted when disabled) |
| onAction | - | Action button clicked (does not trigger onClick; not emitted when disabled) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| progress | `number` | Upgrade progress percentage. When nextGrowth is greater than 0, it is growth / nextGrowth × 100, rounded and clamped to an integer from 0 to 100; when nextGrowth is not greater than 0, it is 0. A growth or nextGrowth that is not a finite number is treated as 0 |
| formattedPoints | `string` | Points formatted with thousands separators |
