---
layout: doc
outline: deep
title: PayMethod 支付方式
titleTemplate: SeeYouUI - PayMethod 支付方式
description: SeeYouUI 组件库 seePayMethod 支付方式组件
iframeSrc: /pages/seePayMethod/index
---

# PayMethod 支付方式

支付方式选择：以单选列表展示各支付方式的图标、名称、说明与标签，支持禁用单项或整体禁用，常用于收银台与订单确认页。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-pay-method v-model="method" :options="options" @onChange="onChange" />
</template>

<script setup>
import { ref } from 'vue'
const method = ref('wechat')
const options = [
  { value: 'wechat', label: '微信支付', icon: '微', tag: '推荐' },
  { value: 'alipay', label: '支付宝', icon: '支' },
  { value: 'balance', label: '余额支付', icon: '余', desc: '可用余额 ¥128.00' },
  { value: 'card', label: '银行卡', icon: '卡', desc: '暂未绑定银行卡', disabled: true }
]
const onChange = (value, option) => console.log(value, option)
</script>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| modelValue | `string \| number` | `''` | 当前选中的支付方式（v-model） |
| options | `PayMethodOption[]` | `[]` | 支付方式列表（`{ value, label, desc?, icon?, iconUrl?, tag?, disabled? }`） |
| title | `string` | `''` | 标题；为空时使用语言包：中文「支付方式」，英文「Payment method」 |
| isTitle | `boolean` | `true` | 是否显示标题 |
| isDisabled | `boolean` | `false` | 是否禁用整个组件 |
| ariaLabel | `string` | `''` | 无障碍标签；为空时使用解析后的标题（`title` 或语言包标题） |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| update:modelValue | `(value: string \| number)` | 选中项变化（v-model） |
| onChange | `(value: string \| number, option: PayMethodOption)` | 选中项变化（点击已选中项或禁用项时不触发） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| selected | `PayMethodOption \| undefined` | 当前选中的选项 |
