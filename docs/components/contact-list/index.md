---
layout: doc
outline: deep
title: ContactList 联系人列表
titleTemplate: SeeYouUI - ContactList 联系人列表
description: SeeYouUI 组件库 SeeContactList 联系人列表
iframeSrc: /pages/seeContactList/index
---

# ContactList 联系人列表

> 联系人列表。支持选中、默认标签、编辑与底部新建，适用于订单联系人选择与通讯录管理。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-contact-list v-model="chosenId" :list="list" @on-add="onAdd" @on-edit="onEdit" @on-select="onSelect" />
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| v-model / model-value | 当前选中联系人 id | `string \| number` | `''` |
| list | 联系人列表。不是数组时按空列表处理，`null` 或非对象的条目会被忽略 | `ContactListItem[]` | `[]` |
| default-tag-text | 默认标签文案 | `string` | `默认` |
| add-text | 新增按钮文案 | `string` | `新建联系人` |
| is-show-add-button | 显示新增按钮 | `boolean` | `true` |
| checked-color | 选中色 | `string` | `''` |
| aria-label | 无障碍标签；为空时使用「联系人列表」 | `string` | `''` |

### ContactListItem

| 字段 | 说明 | 类型 |
|------|------|------|
| id | 唯一标识 | `string \| number` |
| name | 姓名 | `string` |
| tel | 电话 | `string` |
| isDefault | 是否默认 | `boolean` |
| isDisabled | 是否禁用。禁用的联系人点击或键盘激活时仍触发 `onClickItem`，但不会改变选中，也不会触发 `update:modelValue` 或 `onSelect` | `boolean` |

### Events

| 事件名 | 说明 | 回调参数 |
|------|------|------|
| update:modelValue | `v-model` 更新。点击未禁用且不是当前选中项的联系人时触发，参数为该联系人 `id` | `(value: string \| number)` |
| on-select | 选中联系人 | `(item: ContactListItem, index: number)` |
| on-add | 点击新增 | - |
| on-edit | 点击编辑 | `(item: ContactListItem, index: number)` |
| on-click-item | 点击整行 | `(item: ContactListItem, index: number)` |

### 键盘与无障碍

可用联系人使用 roving tabindex：第一个已选中且未禁用的联系人 `tabindex` 为 `0`，否则第一个未禁用的联系人为 `0`，其余可用联系人为 `-1`。`isDisabled` 的联系人 `tabindex` 为 `-1`，并带有 `aria-disabled="true"`。编辑按钮和新增按钮的 `tabindex` 为 `0`。

H5 下，在联系人行上按 Enter 或 Space 会按点击该行处理。在编辑或新增按钮上按 Enter 或 Space 会触发对应操作。Space 不会滚动页面，按键重复（`repeat`）会被忽略。

在联系人上按方向键、Home 或 End 只在未禁用的联系人之间移动焦点，不会改变选中项。ArrowDown 和 ArrowRight 移到下一个，ArrowUp 和 ArrowLeft 移到上一个，并在两端循环。Home 移到第一个未禁用联系人，End 移到最后一个。

### Slots

| 名称 | 说明 |
|------|------|
| empty | 空状态 |
| edit-icon | 自定义编辑图标 |
