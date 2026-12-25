---
layout: doc
outline: deep
title: ContactEdit 联系人编辑
titleTemplate: SeeYouUI - ContactEdit 联系人编辑
description: SeeYouUI 组件库 seeContactEdit 联系人编辑组件
iframeSrc: /pages/seeContactEdit/index
---

# ContactEdit 联系人编辑

> 联系人编辑表单，支持姓名、电话与默认联系人，可配合 ContactList / ContactCard 使用。

## 基本使用

```html:line-numbers {}
<see-contact-edit v-model="contact" @on-save="onSave" />
```

## 键盘与无障碍

保存按钮和删除按钮都可以聚焦。删除按钮的 `tabindex` 为 `0`。保存按钮未禁用时 `tabindex` 为 `0`；`isDisableSave` 为 `true` 时 `tabindex` 为 `-1`，并带有 `aria-disabled="true"`。

H5 下，在保存按钮或删除按钮上按 Enter 或 Space 会按点击处理：保存按钮先校验，删除按钮触发 `onDelete`。Space 不会滚动页面，按键重复（`repeat`）会被忽略。禁用的保存按钮不会触发保存。

## 数据与校验

`modelValue` 为 `null` 或非对象（包括数组）时按空联系人处理。姓名和电话如果是有限数字，会转成字符串；`null`、对象或非有限数字会转成空字符串。`id` 只保留字符串或数字，其他类型会被丢弃。

保存校验时，电话中的空格会被忽略，例如 `138 0013 8000` 可以按 `13800138000` 通过。

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| modelValue | 联系人信息（`v-model`） | `ContactEditInfo` | `{}` |
| isShowSetDefault | 是否显示设为默认联系人开关 | `boolean` | `true` |
| isShowDelete | 是否显示删除按钮 | `boolean` | `false` |
| saveButtonText | 保存按钮文案（留空使用 i18n 默认值） | `string` | `''` |
| deleteButtonText | 删除按钮文案（留空使用 i18n 默认值） | `string` | `''` |
| namePlaceholder | 姓名输入框占位文案；为空时使用语言包：中文「姓名」，英文「Name」 | `string` | `''` |
| telPlaceholder | 电话输入框占位文案；为空时使用语言包：中文「电话」，英文「Phone」 | `string` | `''` |
| defaultSwitchLabel | 默认联系人开关文案；为空时使用语言包：中文「设为默认联系人」，英文「Set as default contact」 | `string` | `''` |
| isDisableSave | 是否禁用保存按钮 | `boolean` | `false` |
| ariaLabel | 无障碍标签；为空时使用语言包：中文「联系人编辑」，英文「Contact edit」 | `string` | `''` |

### ContactEditInfo 类型

| 字段 | 说明 | 类型 |
| --- | --- | --- |
| id | 联系人 ID（编辑场景） | `string \| number` |
| name | 联系人姓名 | `string` |
| tel | 联系电话 | `string` |
| isDefault | 是否默认联系人 | `boolean` |

### Events

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| update:modelValue | `v-model` 绑定值更新 | `ContactEditInfo` |
| onChange | 字段变化时触发 | `ContactEditInfo` |
| onSave | 校验通过并点击保存时触发 | `ContactEditInfo` |
| onDelete | 点击删除按钮时触发 | `ContactEditInfo` |
| onValidateError | 保存校验失败时触发 | `message: string` |

### Expose

| 方法名 | 说明 | 返回值 |
| --- | --- | --- |
| validate | 手动触发校验，通过返回 `null`，失败返回错误文案 | `string \| null` |
| getValues | 获取当前联系人数据快照 | `ContactEditInfo` |
