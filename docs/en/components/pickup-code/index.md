---
layout: doc
outline: deep
title: PickupCode
titleTemplate: SeeYouUI - PickupCode
description: SeeYouUI seePickupCode pickup code card
iframeSrc: /pages/seePickupCode/index
---

# PickupCode

In-store pickup code card: shows the pickup code in groups with a copy button, plus status (awaiting pickup / picked up / expired), pickup point name, address, validity and a tip.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Basic Usage

```vue
<template>
  <see-pickup-code
    code="83651209"
    store-name="See Pickup Point (People Square)"
    address="1 Renmin Avenue, Huangpu, Shanghai"
    expire-text="Pick up before 12-26 20:00"
    @onCopy="onCopy"
  />
</template>

<script setup>
const onCopy = (code) => console.log(code)
</script>
```

## Picked Up / Expired

```vue
<template>
  <see-pickup-code code="520913" status="used" :group-size="3" />
  <see-pickup-code code="10248877" status="expired" tip="This code has expired, please contact support" />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| code | `string` | `''` | Pickup code. The display removes whitespace from the code before grouping it by groupSize. Copying copies the original value, including any whitespace it contains |
| groupSize | `number` | `4` | Insert a space every N characters (0 disables grouping). The value is floored; grouping is disabled when the floored value is not greater than 0 |
| title | `string` | `''` | Title. Empty uses the locale pack: `取货码` in Chinese, `Pickup code` in English |
| status | `'pending' \| 'used' \| 'expired'` | `'pending'` | Status |
| statusText | `string` | `''` | Custom status text. Empty uses the locale pack for the status: pending is `待取货` / `Awaiting pickup`, used is `已取货` / `Picked up`, expired is `已失效` / `Expired` |
| storeName | `string` | `''` | Pickup point name |
| address | `string` | `''` | Pickup point address |
| expireText | `string` | `''` | Validity text |
| tip | `string` | `''` | Tip text. Empty uses the locale pack: `请向店员出示取货码` in Chinese, `Show this code to the staff` in English |
| isCopyable | `boolean` | `true` | Show the copy button (only while awaiting pickup) |
| ariaLabel | `string` | `''` | Accessible label. Empty joins the title, grouped code and status text with spaces |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| onClick | - | Card clicked |
| onCopy | `(code: string)` | Pickup code copied (does not trigger onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| formattedCode | `string` | Grouped pickup code |
| statusLabel | `string` | Current status text |
| copy | `() => void` | Copy the pickup code |
