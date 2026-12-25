---
layout: doc
outline: deep
title: TimeSelect 时间选择
titleTemplate: SeeYouUI - TimeSelect 时间选择
description: SeeYouUI 组件库 seeTimeSelect 时间段选择组件
iframeSrc: /pages/seeTimeSelect/index
---

# TimeSelect 时间选择

按固定步长生成可选时间点（如 `09:00` / `09:30`），底部弹层点选。适合预约、排班与营业时段，区别于滚轮 `DatetimePicker`。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-time-select v-model="time" start="09:00" end="18:00" :step="30" />
</template>

<script setup>
import { ref } from 'vue'
const time = ref('09:30')
</script>
```

## 步长与可选范围

```vue
<template>
  <see-time-select
    v-model="time"
    start="08:00"
    end="22:00"
    :step="15"
    min-time="10:00"
    max-time="20:00"
    is-clearable
  />
</template>
```

## 键盘与焦点

- 触发区的 `role` 为 `combobox`，并带有 `aria-expanded` 与 `aria-haspopup="listbox"`。禁用或只读时触发区的 `tabindex` 为 `-1`，否则为 `0`。
- 选项使用 roving tabindex：只有选中且可用的选项进入 Tab 顺序；没有这样的选项时，第一个可用选项进入 Tab 顺序。禁用选项不进入 Tab 顺序。
- 仅 H5：在触发区按 Enter 或空格会打开或关闭面板，并阻止空格滚动页面。长按产生的重复 keydown 不会再次触发。在触发区按 ArrowDown 或 ArrowUp 会打开面板，并把焦点移到当前可聚焦的选项。
- 仅 H5：在清空按钮或取消按钮上按 Enter 或空格会清空或关闭面板。
- 仅 H5：在可用选项上按 Enter 或空格会选中该项。方向键、Home 和 End 在可用选项之间移动焦点，跳过禁用选项并循环，不会改变选中项。面板内按 Escape 会关闭面板。
- 禁用或只读时，触发区的键盘操作不会打开或关闭面板。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| modelValue | string | '' | 当前时间（HH:mm），支持 v-model |
| start | string | '09:00' | 起始时间，格式为 `H:mm` 或 `HH:mm`，会先去掉首尾空白。无法解析、小时不在 0-23 或分钟不在 0-59 时回退为 `09:00`；晚于 `end` 时与 `end` 交换 |
| end | string | '18:00' | 结束时间，格式与 `start` 相同。无法解析时回退为 `18:00`；早于 `start` 时与 `start` 交换。选项从 `start` 起按 `step` 递增，直到不超过 `end` |
| step | number | 30 | 步长（分钟）。生成时段时先向下取整；为 NaN、无穷大、小于 1 或无法转成数字时回退为 30 |
| minTime | string | '' | 可选下限，早于此的选项禁用。为空或无法按 `start` 的格式解析时不生效 |
| maxTime | string | '' | 可选上限，晚于此的选项禁用。为空或无法按 `start` 的格式解析时不生效 |
| placeholder | string | '' | 占位文案 |
| title | string | '' | 弹层标题 |
| isDisabled | boolean | false | 是否禁用。禁用时不打开面板、不显示清空按钮；父级 Form 的 isDisabled 也会生效 |
| isReadonly | boolean | false | 是否只读，只读时不打开面板、不显示清空按钮；父级 Form 的 isReadonly 也会生效 |
| isClearable | boolean | false | 是否可清空 |
| maxHeight | string | '50vh' | 列表最大高度 |
| ariaLabel | string | '' | 无障碍标签 |

## Events

| 事件 | 说明 | 回调参数 |
|------|------|------|
| update:modelValue | v-model 更新 | `(value: string)` |
| onChange | 选中变化 | `(value: string)` |
| onClear | 清空 | - |
| onOpen / onClose | 弹层开关 | - |

## Methods

| 方法 | 说明 |
|------|------|
| open | 打开选择面板 |
| close | 关闭选择面板 |
