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
