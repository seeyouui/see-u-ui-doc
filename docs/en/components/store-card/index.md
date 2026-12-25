---
layout: doc
outline: deep
title: StoreCard
titleTemplate: SeeYouUI - StoreCard
description: SeeYouUI seeStoreCard store card
iframeSrc: /pages/seeStoreCard/index
---

# StoreCard

Store card: shows the store image, name, business status, address, distance, opening hours and tags, with call and navigate buttons. Commonly used in store lists, pickup point selection and nearby stores.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Basic Usage

```vue
<template>
  <see-store-card
    name="See Store (People Square)"
    address="1 Renmin Avenue, Huangpu, Shanghai"
    distance="1.2km"
    hours="10:00-22:00"
    phone="021-12345678"
    @onCall="onCall"
    @onNavigate="onNavigate"
  />
</template>

<script setup>
const onCall = (phone) => console.log(phone)
const onNavigate = () => console.log('navigate')
</script>
```

The call button dials `phone` with `uni.makePhoneCall` and emits `onCall` after the call succeeds. The navigate button only emits `onNavigate`; open the map in your own handler.

## Status and Tags

```vue
<template>
  <see-store-card
    name="See Store (Jingan)"
    status="rest"
    address="1 West Nanjing Road, Jingan, Shanghai"
    distance="3.5km"
    :tags="['Pickup', 'Free parking']"
  />
  <see-store-card name="See Store (Xuhui)" status="closed" :is-navigable="false" />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| name | `string` | `''` | Store name |
| image | `string` | `''` | Store image URL. Empty shows a placeholder icon |
| address | `string` | `''` | Store address |
| distance | `string` | `''` | Distance text (such as 1.2km) |
| hours | `string` | `''` | Opening hours |
| phone | `string` | `''` | Phone number. Empty hides the call button |
| status | `'open' \| 'closed' \| 'rest'` | `'open'` | Business status. Unknown values fall back to open |
| statusText | `string` | `''` | Custom status text. Empty uses the built-in text for status |
| tags | `string[]` | `[]` | Tag list |
| isCallable | `boolean` | `true` | Show the call button (requires phone) |
| isNavigable | `boolean` | `true` | Show the navigate button |
| isDisabled | `boolean` | `false` | Disable click, call and navigate |
| ariaLabel | `string` | `''` | Accessible label. Empty joins the name, status, address and distance with spaces |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| onClick | - | Card clicked (not emitted when disabled) |
| onCall | `(phone: string)` | Store phone call succeeded (does not trigger onClick) |
| onNavigate | - | Navigate button clicked (does not trigger onClick; not emitted when disabled) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| statusLabel | `string` | Current status text |
| call | `() => void` | Call the store phone |
