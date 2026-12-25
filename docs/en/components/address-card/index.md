---
layout: doc
outline: deep
title: AddressCard
titleTemplate: SeeYouUI - AddressCard
description: SeeYouUI seeAddressCard shipping address card
iframeSrc: /pages/seeAddressCard/index
---

# AddressCard

Shipping address card: shows the recipient name, phone number, detailed address, default tag and a custom tag, with an optional right arrow, edit button and an empty state when no address is selected. Commonly used on order confirmation pages.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Basic Usage

```vue
<template>
  <see-address-card
    name="Zhang San"
    phone="138****0000"
    address="1 Renmin Avenue, Huangpu, Shanghai"
    is-default
    @onClick="onSelect"
  />
</template>

<script setup>
const onSelect = () => console.log('select address')
</script>
```

## Edit Button and Custom Tag

```vue
<template>
  <see-address-card
    name="Zhang San"
    phone="138****0000"
    address="1 Renmin Avenue, Huangpu, Shanghai"
    tag="Company"
    is-editable
    :is-arrow="false"
    @onEdit="onEdit"
  />
</template>

<script setup>
const onEdit = () => console.log('edit address')
</script>
```

## Empty State

When both name and address are empty, the empty text is shown and the edit button is hidden.

```vue
<template>
  <see-address-card @onClick="onSelect" />
  <see-address-card empty-text="Add a shipping address" />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| name | `string` | `''` | Recipient name |
| phone | `string` | `''` | Phone number |
| address | `string` | `''` | Detailed address |
| isDefault | `boolean` | `false` | Whether this is the default address (shows the default tag) |
| defaultText | `string` | `''` | Default tag text. Empty uses the built-in "Default" |
| tag | `string` | `''` | Custom tag (such as Company or Home) |
| isArrow | `boolean` | `true` | Show the right arrow |
| isEditable | `boolean` | `false` | Show the edit button (hidden in the empty state) |
| emptyText | `string` | `''` | Empty state text. Empty uses the built-in "Select a shipping address" |
| isDisabled | `boolean` | `false` | Disable click and edit |
| ariaLabel | `string` | `''` | Accessible label. Empty joins the name, phone and address with spaces, or uses the empty text in the empty state |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| onClick | - | Card clicked (not emitted when disabled) |
| onEdit | - | Edit button clicked (does not trigger onClick; not emitted when disabled) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| isEmpty | `boolean` | Whether the card is empty (both name and address are empty) |
