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
| modelValue | 联系人信息（v-model） | `ContactEditInfo` | `{}` |
| isShowSetDefault | 是否显示默认开关 | `boolean` | `true` |
| isShowDelete | 是否显示删除按钮 | `boolean` | `false` |
| isDisableSave | 是否禁用保存 | `boolean` | `false` |

### Events

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| onChange | 字段变化 | `ContactEditInfo` |
| onSave | 保存成功 | `ContactEditInfo` |
| onDelete | 点击删除 | `ContactEditInfo` |
| onValidateError | 校验失败 | `string` |

