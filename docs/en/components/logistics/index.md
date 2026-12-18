---
layout: doc
outline: deep
title: Logistics
titleTemplate: SeeYouUI - Logistics
description: SeeYouUI seeLogistics order tracking status card
iframeSrc: /pages/seeLogistics/index
---

# Logistics

Order tracking status card: shows logistics status, latest trace and time, carrier and tracking number, with copy tracking number and tap to view details.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Basic Usage

```vue
<template>
  <see-logistics
    status="transit"
    latest-text="Parcel arrived at Shanghai hub"
    latest-time="12-18 10:20"
    company="SF Express"
    tracking-no="SF1234567890"
    @onClick="onDetail"
    @onCopy="onCopy"
  />
</template>
```

## Custom Status Text

```vue
<template>
  <see-logistics status-text="In customs" latest-text="Parcel is clearing customs" :is-copyable="false" />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| status | `'pending' \| 'transit' \| 'delivering' \| 'signed' \| 'exception'` | `'transit'` | Logistics status |
| statusText | `string` | `''` | Custom status text. Empty uses the built-in locale text for the status (for example `运输中` in Chinese, `In transit` in English) |
| latestText | `string` | `''` | Latest trace description. Empty uses the locale pack: `暂无物流信息` in Chinese, `No tracking updates yet` in English |
| latestTime | `string` | `''` | Latest trace time |
| company | `string` | `''` | Carrier name |
| trackingNo | `string` | `''` | Tracking number |
| isCopyable | `boolean` | `true` | Show copy tracking number |
| isDisabled | `boolean` | `false` | Disable tap to view details |
| ariaLabel | `string` | `''` | Accessible label. Empty joins the non-empty status label, latestText, carrier and tracking number with spaces |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| onClick | `()` | Card tapped (not when disabled) |
| onCopy | `(trackingNo: string)` | Tracking number copied |

## Expose

| Name | Type | Description |
|------|------|-------------|
| statusLabel | `string` | Current status label |
| copy | `() => void` | Copy tracking number |
