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
| modelValue | 地址信息（`v-model`） | `AddressEditInfo` | `{}` |
| isShowArea | 是否显示地区选择行 | `boolean` | `true` |
| isShowDetail | 是否显示详细地址输入框 | `boolean` | `true` |
| isShowPostal | 是否显示邮政编码输入框 | `boolean` | `false` |
| isShowSetDefault | 是否显示设为默认地址开关 | `boolean` | `true` |
| isShowDelete | 是否显示删除按钮 | `boolean` | `false` |
| saveButtonText | 保存按钮文案（留空使用 i18n 默认值） | `string` | `''` |
| deleteButtonText | 删除按钮文案（留空使用 i18n 默认值） | `string` | `''` |
| namePlaceholder | 收货人输入框占位文案；为空时使用语言包：中文「收货人姓名」，英文「Recipient name」 | `string` | `''` |
| telPlaceholder | 手机号输入框占位文案；为空时使用语言包：中文「收货人手机号」，英文「Mobile number」 | `string` | `''` |
| areaPlaceholder | 地区选择行占位文案；为空时使用语言包：中文「选择省 / 市 / 区」，英文「Select province / city / district」 | `string` | `''` |
| detailPlaceholder | 详细地址输入框占位文案；为空时使用语言包：中文「街道门牌、楼层房间号等信息」，英文「Street, building, room…」 | `string` | `''` |
| postalPlaceholder | 邮政编码输入框占位文案；为空时使用语言包：中文「邮政编码」，英文「Postal code」 | `string` | `''` |
| defaultSwitchLabel | 默认地址开关文案；为空时使用语言包：中文「设为默认收货地址」，英文「Set as default address」 | `string` | `''` |
| isDisableSave | 是否禁用保存按钮 | `boolean` | `false` |
| ariaLabel | 无障碍标签；为空时使用语言包：中文「地址编辑」，英文「Address edit」 | `string` | `''` |

### AddressEditInfo 类型

| 字段 | 说明 | 类型 |
| --- | --- | --- |
| id | 地址 ID（编辑场景） | `string \| number` |
| name | 收货人姓名 | `string` |
| tel | 手机号 | `string` |
| areaCode | 省市区地区码路径 | `(string \| number)[]` |
| province | 省 | `string` |
| city | 市 | `string` |
| county | 区/县 | `string` |
| areaText | 地区展示文案 | `string` |
| addressDetail | 详细地址 | `string` |
| postalCode | 邮政编码 | `string` |
| isDefault | 是否默认地址 | `boolean` |

### Events

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| update:modelValue | `v-model` 绑定值更新 | `AddressEditInfo` |
| onChange | 任意字段变化时触发 | `AddressEditInfo` |
| onSave | 校验通过并点击保存时触发 | `AddressEditInfo` |
| onDelete | 点击删除按钮时触发 | `AddressEditInfo` |
| onClickArea | 点击地区选择行时触发（通常用于拉起 `see-area`） | `AddressEditInfo` |
| onValidateError | 保存校验失败时触发 | `message: string` |

### Expose

| 方法名 | 说明 | 返回值 |
| --- | --- | --- |
| validate | 手动触发校验，通过返回 `null`，失败返回错误文案 | `string \| null` |
| getValues | 获取当前表单数据快照 | `AddressEditInfo` |
