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

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| modelValue | string | '' | 当前时间（HH:mm），支持 v-model |
| start | string | '09:00' | 起始时间，格式为 `H:mm` 或 `HH:mm`，会先去掉首尾空白。无法解析、小时不在 0-23、分钟不在 0-59，或晚于 `end` 时，不生成任何选项 |
| end | string | '18:00' | 结束时间，格式与 `start` 相同。无法解析或早于 `start` 时，不生成任何选项。选项从 `start` 起按 `step` 递增，直到不超过 `end` |
| step | number | 30 | 步长（分钟）。生成时段时先向下取整，小于 1 按 1；为 0 或无法转成数字时按 30 |
| minTime | string | '' | 可选下限，早于此的选项禁用。为空或无法按 `start` 的格式解析时不生效 |
| maxTime | string | '' | 可选上限，晚于此的选项禁用。为空或无法按 `start` 的格式解析时不生效 |
| placeholder | string | '' | 占位文案 |
| title | string | '' | 弹层标题 |
| isDisabled | boolean | false | 是否禁用 |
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
