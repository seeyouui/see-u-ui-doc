---
layout: doc
outline: deep
title: AddressList 地址列表
titleTemplate: SeeYouUI - AddressList 地址列表
description: SeeYouUI 组件库 SeeAddressList 地址列表
iframeSrc: /pages/seeAddressList/index
---

# AddressList 地址列表

> 收货地址列表。支持选中、默认标签、不可配送分组、编辑与底部新增按钮，适用于订单确认与地址管理页。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-address-list v-model="chosenId" :list="list" @on-add="onAdd" @on-edit="onEdit" @on-select="onSelect" />
```

### 不可配送地址

```html:line-numbers {}
<see-address-list
  v-model="chosenId"
  :list="list"
  :disabled-list="disabledList"
  disabled-text="以下地址超出配送范围"
/>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| v-model / model-value | 当前选中地址 id | `string \| number` | `''` |
| list | 地址列表。不是数组时按空列表处理，`null` 或非对象的条目会被忽略 | `AddressListItem[]` | `[]` |
| disabled-list | 不可配送列表。不是数组时按空列表处理，`null` 或非对象的条目会被忽略 | `AddressListItem[]` | `[]` |
| disabled-text | 不可配送区标题 | `string` | `以下地址超出配送范围` |
| default-tag-text | 默认标签文案 | `string` | `默认` |
| add-button-text | 新增按钮文案 | `string` | `新增地址` |
| is-show-add-button | 显示新增按钮 | `boolean` | `true` |
| is-switchable | 是否可切换选中 | `boolean` | `true` |
| checked-color | 选中色 | `string` | `''` |
| aria-label | 无障碍标签；为空时使用「地址列表」 | `string` | `''` |

### AddressListItem

| 字段 | 说明 | 类型 |
|------|------|------|
| id | 唯一标识 | `string \| number` |
| name | 收货人 | `string` |
| tel | 电话 | `string` |
| address | 详细地址 | `string` |
| isDefault | 是否默认 | `boolean` |
| isDisabled | 是否禁用 | `boolean` |

### Events

| 事件名 | 说明 | 回调参数 |
|------|------|------|
| update:modelValue | `v-model` 更新。点击可切换且未禁用、并且不是当前选中项的地址时触发，参数为该地址 `id` | `(value: string \| number)` |
| on-select | 选中地址变化 | `(item: AddressListItem, index: number)` |
| on-add | 点击新增 | - |
| on-edit | 点击编辑 | `(item: AddressListItem, index: number)` |
| on-click-item | 点击整行 | `(item: AddressListItem, index: number)` |

### 键盘与无障碍

可用地址使用 roving tabindex：第一个已选中且未禁用的地址 `tabindex` 为 `0`，否则第一个未禁用的地址为 `0`，其余可用地址为 `-1`。`list` 中 `isDisabled` 的地址，以及 `disabledList` 中的地址，`tabindex` 为 `-1`，并带有 `aria-disabled="true"`。编辑按钮和新增按钮的 `tabindex` 为 `0`。

H5 下，在地址行上按 Enter 或 Space 会按点击该行处理：先触发 `onClickItem`，可切换且未禁用、并且不是当前选中项时再更新选中。在编辑或新增按钮上按 Enter 或 Space 会触发对应操作。Space 不会滚动页面，按键重复（`repeat`）会被忽略。

在可用地址上按方向键、Home 或 End 只在未禁用的地址之间移动焦点，不会改变选中项。ArrowDown 和 ArrowRight 移到下一个，ArrowUp 和 ArrowLeft 移到上一个，并在两端循环。Home 移到第一个未禁用地址，End 移到最后一个。不可配送分组中的地址不响应方向键。

### Slots

| 名称 | 说明 |
|------|------|
| empty | 空状态 |
| edit-icon | 自定义编辑图标 |
