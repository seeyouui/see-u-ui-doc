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

## Examples

### Basic

```html:line-numbers {}
<see-address-list v-model="chosenId" :list="list" @on-add="onAdd" @on-edit="onEdit" @on-select="onSelect" />
```

### Out-of-range addresses

```html:line-numbers {}
<see-address-list
  v-model="chosenId"
  :list="list"
  :disabled-list="disabledList"
  disabled-text="Addresses out of delivery range"
/>
```


::: tip Text prop defaults
SeeYouUI ships Chinese literal defaults for many text props (see source @default). English docs mark those defaults as (zh-CN) and give an EN gloss in the description — pass the prop explicitly to localize.
:::

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| v-model / model-value | Selected address ID | `string \| number` | `''` |
| list | Address list | `AddressListItem[]` | `[]` |
| disabled-list | Out-of-delivery-range address list | `AddressListItem[]` | `[]` |
| disabled-text | Disabled section title (EN gloss: Addresses out of delivery range) | `string` | `(zh-CN)` |
| default-tag-text | Default address tag label (EN gloss: Default) | `string` | `(zh-CN)` |
| add-button-text | Add button label (EN gloss: Add address) | `string` | `(zh-CN)` |
| is-show-add-button | Whether to show the add button | `boolean` | `true` |
| is-switchable | Whether items can be switched/selected | `boolean` | `true` |
| checked-color | Checked radio accent color | `string` | `''` |
| aria-label | Accessibility label. Empty falls back to the fixed Chinese string `地址列表` | `string` | `''` |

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

| Event | Description | Callback args |
|------|------|------|
| update:modelValue | `v-model` update. Emitted when a switchable, enabled address that is not already selected is clicked. The value is that address `id` | `(value: string \| number)` |
| on-select | Triggered when selected address changes | `(item: AddressListItem, index: number)` |
| on-add | Triggered when add button is clicked | - |
| on-edit | Triggered when edit icon is clicked | `(item: AddressListItem, index: number)` |
| on-click-item | Triggered when an address row is clicked | `(item: AddressListItem, index: number)` |

### Slots

| Slot | Description |
|------|-------------|
| empty | Custom empty state content |
| edit-icon | Custom edit action icon |
