---
layout: doc
outline: deep
title: AddressList
titleTemplate: SeeYouUI - AddressList
description: SeeYouUI SeeAddressList component
iframeSrc: /pages/seeAddressList/index
---

# AddressList

> Address list for checkout and address management. Supports selection, default tag, out-of-range group, edit and add.

## Platform

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## Example

```html:line-numbers {}
<see-address-list v-model="chosenId" :list="list" @on-add="onAdd" @on-edit="onEdit" @on-select="onSelect" />
```

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| v-model / model-value | Selected address ID | `string \| number` | `''` |
| list | Address list | `AddressListItem[]` | `[]` |
| disabled-list | Out-of-delivery-range address list | `AddressListItem[]` | `[]` |
| disabled-text | Disabled section title | `string` | `'以下地址超出配送范围'` |
| default-tag-text | Default address tag label | `string` | `'默认'` |
| add-button-text | Add button label | `string` | `'新增地址'` |
| is-show-add-button | Whether to show the add button | `boolean` | `true` |
| is-switchable | Whether items can be switched/selected | `boolean` | `true` |
| checked-color | Checked radio accent color | `string` | `''` |
| aria-label | Accessibility label | `string` | `''` |

### AddressListItem

| Field | Description | Type |
|-------|-------------|------|
| id | Unique identifier | `string \| number` |
| name | Recipient name | `string` |
| tel | Phone number | `string` |
| address | Full address text | `string` |
| isDefault | Whether default address | `boolean` |
| isDisabled | Whether disabled | `boolean` |

### Events

| Event | Description |
|-------|-------------|
| on-select | Triggered when selected address changes |
| on-add | Triggered when add button is clicked |
| on-edit | Triggered when edit icon is clicked |
| on-click-item | Triggered when an address row is clicked |

### Slots

| Slot | Description |
|------|-------------|
| empty | Custom empty state content |
| edit-icon | Custom edit action icon |
