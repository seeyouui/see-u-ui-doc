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

- Bind `AddressEditInfo` with `v-model`.
- Clicking the area row emits `onClickArea`; open `see-area` externally and write back `areaText` / `province` and related fields.
- Save validates first: failure emits `onValidateError`, success emits `onSave`.

```html:line-numbers {}
<see-address-edit v-model="address" @on-save="onSave" @on-click-area="openArea" />
```

## Delete & Postal Code

```html:line-numbers {}
<see-address-edit
  v-model="address"
  is-show-delete
  is-show-postal
  @on-delete="onDelete"
/>
```

## API

### Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| modelValue | Address info (`v-model`) | `AddressEditInfo` | `{}` |
| isShowArea | Show area picker row | `boolean` | `true` |
| isShowDetail | Show street/detail address field | `boolean` | `true` |
| isShowPostal | Show postal code field | `boolean` | `false` |
| isShowSetDefault | Show default address switch | `boolean` | `true` |
| isShowDelete | Show delete button | `boolean` | `false` |
| saveButtonText | Save button text (uses i18n default when empty) | `string` | `''` |
| deleteButtonText | Delete button text (uses i18n default when empty) | `string` | `''` |
| namePlaceholder | Recipient name placeholder. Empty uses the locale pack: `收货人姓名` in Chinese, `Recipient name` in English | `string` | `''` |
| telPlaceholder | Phone number placeholder. Empty uses the locale pack: `收货人手机号` in Chinese, `Mobile number` in English | `string` | `''` |
| areaPlaceholder | Area picker row placeholder. Empty uses the locale pack: `选择省 / 市 / 区` in Chinese, `Select province / city / district` in English | `string` | `''` |
| detailPlaceholder | Detail address placeholder. Empty uses the locale pack: `街道门牌、楼层房间号等信息` in Chinese, `Street, building, room…` in English | `string` | `''` |
| postalPlaceholder | Postal code placeholder. Empty uses the locale pack: `邮政编码` in Chinese, `Postal code` in English | `string` | `''` |
| defaultSwitchLabel | Default address switch label. Empty uses the locale pack: `设为默认收货地址` in Chinese, `Set as default address` in English | `string` | `''` |
| isDisableSave | Disable save button | `boolean` | `false` |
| ariaLabel | Accessibility label. Empty uses the locale pack: `地址编辑` in Chinese, `Address edit` in English | `string` | `''` |

### AddressEditInfo Type

| Field | Description | Type |
| --- | --- | --- |
| id | Address ID (for editing) | `string \| number` |
| name | Recipient name | `string` |
| tel | Phone number | `string` |
| areaCode | Region code path (province/city/county) | `(string \| number)[]` |
| province | Province | `string` |
| city | City | `string` |
| county | District / County | `string` |
| areaText | Formatted area display text | `string` |
| addressDetail | Street / detail address | `string` |
| postalCode | Postal code | `string` |
| isDefault | Whether set as default address | `boolean` |

### Events

| Event | Description | Callback Parameters |
| --- | --- | --- |
| update:modelValue | `v-model` update event | `AddressEditInfo` |
| onChange | Triggered when any field changes | `AddressEditInfo` |
| onSave | Triggered when save passes validation | `AddressEditInfo` |
| onDelete | Triggered when delete is clicked | `AddressEditInfo` |
| onClickArea | Triggered when area row is clicked (open `see-area`) | `AddressEditInfo` |
| onValidateError | Triggered when validation fails | `message: string` |

### Expose

| Method | Description | Return Type |
| --- | --- | --- |
| validate | Manually validate form; returns error message or `null` | `string \| null` |
| getValues | Get current form data snapshot | `AddressEditInfo` |
