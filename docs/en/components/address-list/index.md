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
|------|------|------|--------|
| v-model | Selected address id | `string \| number` | `''` |
| list | Address list | `AddressListItem[]` | `[]` |
| disabled-list | Out-of-range list | `AddressListItem[]` | `[]` |
| disabled-text | Disabled section title | `string` | `以下地址超出配送范围` |
| default-tag-text | Default tag | `string` | `默认` |
| add-button-text | Add button text | `string` | `新增地址` |
| is-show-add-button | Show add button | `boolean` | `true` |
| is-switchable | Allow switching | `boolean` | `true` |

### Events

| Event | Description |
|------|------|
| on-select | Selection change |
| on-add | Add click |
| on-edit | Edit click |
| on-click-item | Item click |
