---
layout: doc
outline: deep
title: Delivery 配送方式
titleTemplate: SeeYouUI - Delivery 配送方式
description: SeeYouUI 组件库 seeDelivery 配送方式组件
iframeSrc: /pages/seeDelivery/index
---

# Delivery 配送方式

配送方式选择：以单选列表展示快递、同城配送、到店自提等方式，显示说明与运费（运费为 0 或负数时显示免运费），支持禁用单项或整体禁用。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-delivery v-model="delivery" :options="options" @onChange="onChange" />
</template>

<script setup>
import { ref } from 'vue'
const delivery = ref('express')
const options = [
  { value: 'express', label: '快递配送', desc: '1-3 天送达', fee: 8 },
  { value: 'local', label: '同城配送', desc: '当日送达', fee: 5 },
  { value: 'pickup', label: '到店自提', desc: '到店后出示取货码', fee: 0 },
  { value: 'cold', label: '冷链配送', desc: '当前地区暂不支持', fee: 20, disabled: true }
]
const onChange = (value, option) => console.log(value, option)
</script>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| modelValue | `string \| number` | `''` | 当前选中的配送方式（v-model） |
| options | `DeliveryOption[]` | `[]` | 配送方式列表（`{ value, label, desc?, fee?, disabled? }`）。fee 为字符串时按 parseFloat 解析；为 0、负数或无法转成有限数字时显示免运费；大于 0 时显示货币符号并保留两位小数 |
| title | `string` | `''` | 标题；为空时使用语言包文案：中文「配送方式」，英文「Delivery method」 |
| isTitle | `boolean` | `true` | 是否显示标题 |
| currency | `string` | `'¥'` | 货币符号 |
| isDisabled | `boolean` | `false` | 是否禁用整个组件 |
| ariaLabel | `string` | `''` | 无障碍标签；为空时使用标题（标题为空时即语言包标题文案） |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| update:modelValue | `(value: string \| number)` | 选中项变化（v-model） |
| onChange | `(value: string \| number, option: DeliveryOption)` | 选中项变化（点击已选中项或禁用项时不触发） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| selected | `DeliveryOption \| undefined` | 当前选中的选项 |
