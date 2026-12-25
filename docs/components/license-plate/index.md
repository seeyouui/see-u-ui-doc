---
layout: doc
outline: deep
title: LicensePlate 车牌号输入
titleTemplate: SeeYouUI - LicensePlate 车牌号输入
description: SeeYouUI 组件库 seeLicensePlate 车牌号输入组件
iframeSrc: /pages/seeLicensePlate/index
---

# LicensePlate 车牌号输入

车牌号分格展示与输入：省份 + 字母 + 分隔点 + 序号，支持新能源 8 位、当前格高亮与格子点击，配合键盘使用。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-license-plate
    v-model="plate"
    is-active
    :active-index="active"
    @onCellClick="active = $event"
  />
</template>

<script setup>
import { ref } from 'vue'
const plate = ref('沪A')
const active = ref(2)
</script>
```

## 新能源车牌

```vue
<template>
  <see-license-plate v-model="plate" v-model:is-new-energy="newEnergy" is-new-energy-toggle />
</template>

<script setup>
import { ref } from 'vue'
const plate = ref('京AD12345')
const newEnergy = ref(true)
</script>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| modelValue | `string` | `''` | 车牌号（v-model，自动转大写，忽略空格与分隔点）。展示时按当前最大位数截断：普通车牌 7 位，新能源 8 位。超出部分只影响展示，不会改写绑定值；切回普通车牌时若规范化后超过 7 位，才会截断并更新绑定值 |
| isNewEnergy | `boolean` | `false` | 是否新能源车牌（8 位，支持 v-model:is-new-energy） |
| isNewEnergyToggle | `boolean` | `false` | 是否显示新能源切换按钮 |
| activeIndex | `number` | `-1` | 当前高亮的字符下标（0 起，-1 表示无） |
| isActive | `boolean` | `false` | 是否显示当前格高亮 |
| size | `'small' \| 'default' \| 'large'` | `'default'` | 尺寸 |
| isDisabled | `boolean` | `false` | 是否禁用 |
| ariaLabel | `string` | `''` | 无障碍标签；为空时由语言包「车牌号」与当前车牌号拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| update:modelValue | `(value: string)` | 车牌号变化（v-model） |
| update:isNewEnergy | `(value: boolean)` | 新能源模式变化（切回普通车牌时超过 7 位的字符会被截断） |
| onChange | `(value: string)` | 切回普通车牌并截断车牌号时触发 |
| onCellClick | `(index: number)` | 点击字符格（字符下标，分隔点不触发） |
| onFocus | `(index: number)` | 点击字符格时与 onCellClick 同时触发 |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| isComplete | `boolean` | 是否已填满 |
| maxLength | `number` | 当前最大位数（7 或 8） |
