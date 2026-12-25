---
layout: doc
outline: deep
title: Refund
titleTemplate: SeeYouUI - Refund
description: SeeYouUI seeRefund refund progress card
iframeSrc: /pages/seeRefund/index
---

# Refund

Refund / after-sales progress card: refund status and description, refund amount, reason, refund number (copyable) and progress steps.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Basic Usage

```vue
<template>
  <see-refund
    status="processing"
    description="The seller will respond within 48 hours"
    :amount="99"
    reason="No longer needed"
    refund-no="R20261218001"
    @onCopy="onCopy"
  />
</template>

<script setup>
const onCopy = (no) => console.log(no)
</script>
```

## With Progress Steps

```vue
<template>
  <see-refund status="processing" :amount="99" :steps="steps" :current="1" />
</template>

<script setup>
const steps = [
  { title: 'Requested', time: '12-18 10:00' },
  { title: 'Seller review', time: '12-18 15:20' },
  { title: 'Refunded' }
]
</script>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| status | `'applied' \| 'processing' \| 'returning' \| 'refunded' \| 'rejected'` | `'applied'` | Refund status |
| statusText | `string` | `''` | Custom status text. Empty uses the built-in locale text for the status (for example `退款申请已提交` in Chinese, `Refund requested` in English) |
| description | `string` | `''` | Status description |
| amount | `number \| string` | `''` | Refund amount. An empty string hides it. When shown, it is formatted to 2 decimal places; a value that is not a finite number is shown as `0.00` |
| currency | `string` | `'¥'` | Currency symbol |
| reason | `string` | `''` | Refund reason |
| refundNo | `string` | `''` | Refund number |
| isCopyable | `boolean` | `true` | Show the copy button for the refund number |
| steps | `RefundStep[]` | `[]` | Progress steps (`{ title, time? }`, in chronological order) |
| current | `number` | `-1` | Current step index (0-based, -1 means the last step) |
| ariaLabel | `string` | `''` | Accessible label. Empty joins the non-empty status text, description and refund number with spaces |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| onClick | - | Card clicked |
| onCopy | `(refundNo: string)` | Refund number copied (does not trigger onClick) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| statusLabel | `string` | Current status text |
| copy | `() => void` | Copy the refund number |
