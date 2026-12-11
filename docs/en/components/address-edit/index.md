---
layout: doc
outline: deep
title: AddressEdit
titleTemplate: SeeYouUI - AddressEdit
description: SeeYouUI AddressEdit component
iframeSrc: /pages/seeAddressEdit/index
---

# AddressEdit

> Address form for recipient name, phone, area, detail, postal code and default flag. Works with SeeArea / SeeAddressList.

## Platform

| App（vue） | App（nvue） | H5  | Mini Program |
| ---------- | ----------- | --- | ------------ |
| √          | √           | √   | √            |

## Basic

```html:line-numbers {}
<see-address-edit v-model="address" @on-save="onSave" @on-click-area="openArea" />
```

## API

### Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| modelValue | Address info (v-model) | `AddressEditInfo` | `{}` |
| isShowArea | Show area row | `boolean` | `true` |
| isShowDetail | Show detail field | `boolean` | `true` |
| isShowPostal | Show postal code | `boolean` | `false` |
| isShowSetDefault | Show default switch | `boolean` | `true` |
| isShowDelete | Show delete button | `boolean` | `false` |
| isDisableSave | Disable save | `boolean` | `false` |

### Events

| Event | Description | Args |
| --- | --- | --- |
| onChange | Field changed | `AddressEditInfo` |
| onSave | Saved after validation | `AddressEditInfo` |
| onDelete | Delete clicked | `AddressEditInfo` |
| onClickArea | Area row clicked | `AddressEditInfo` |
| onValidateError | Validation failed | `string` |

