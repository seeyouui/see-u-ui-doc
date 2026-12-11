---
layout: doc
outline: deep
title: AddressEdit 地址编辑
titleTemplate: SeeYouUI - AddressEdit 地址编辑
description: SeeYouUI 组件库 seeAddressEdit 地址编辑组件
iframeSrc: /pages/seeAddressEdit/index
---

# AddressEdit 地址编辑

> 收货地址编辑表单，支持姓名、电话、地区、详细地址、邮编与默认地址，可配合 SeeArea / SeeAddressList 使用。

## 平台差异说明

| App（vue） | App（nvue） | H5  | 小程序 |
| ---------- | ----------- | --- | ------ |
| √          | √           | √   | √      |

## 基本使用

- 通过 `v-model` 绑定 `AddressEditInfo`。
- 点击地区行触发 `onClickArea`，由外部打开 `see-area` 后回写 `areaText` / `province` 等字段。
- 点击保存会先校验，失败触发 `onValidateError`，成功触发 `onSave`。

```html:line-numbers {}
<see-address-edit v-model="address" @on-save="onSave" @on-click-area="openArea" />
```

## 删除与邮编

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

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| modelValue | 地址信息（v-model） | `AddressEditInfo` | `{}` |
| isShowArea | 是否显示地区行 | `boolean` | `true` |
| isShowDetail | 是否显示详细地址 | `boolean` | `true` |
| isShowPostal | 是否显示邮编 | `boolean` | `false` |
| isShowSetDefault | 是否显示默认地址开关 | `boolean` | `true` |
| isShowDelete | 是否显示删除按钮 | `boolean` | `false` |
| saveButtonText | 保存按钮文案 | `string` | `'保存'` |
| deleteButtonText | 删除按钮文案 | `string` | `'删除'` |
| isDisableSave | 是否禁用保存 | `boolean` | `false` |

### Events

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| onChange | 字段变化 | `AddressEditInfo` |
| onSave | 保存成功 | `AddressEditInfo` |
| onDelete | 点击删除 | `AddressEditInfo` |
| onClickArea | 点击地区行 | `AddressEditInfo` |
| onValidateError | 校验失败 | `string` |

### Methods

| 方法名 | 说明 | 返回值 |
| --- | --- | --- |
| validate | 手动校验 | `string \| null` |
| getValues | 当前快照 | `AddressEditInfo` |

