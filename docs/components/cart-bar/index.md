---
layout: doc
outline: deep
title: CartBar 购物车栏
titleTemplate: SeeYouUI - CartBar 购物车栏
description: SeeYouUI 组件库 seeCartBar 购物车栏组件
iframeSrc: /pages/seeCartBar/index
---

# CartBar 购物车栏

购物车底部栏：全选、合计金额、已选件数与结算按钮，编辑模式下切换为删除按钮，支持固定底部与安全区适配。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-cart-bar
    v-model:is-checked-all="all"
    :checked-count="2"
    :total-price="148.5"
    @onCheckout="onCheckout"
  />
</template>

<script setup>
import { ref } from 'vue'
const all = ref(false)
const onCheckout = () => console.log('checkout')
</script>
```

## 编辑模式

```vue
<template>
  <see-cart-bar is-edit :checked-count="1" @onDelete="onDelete" />
</template>

<script setup>
const onDelete = () => console.log('delete')
</script>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| isCheckedAll | `boolean` | `false` | 是否全选（v-model:is-checked-all） |
| checkedCount | `number` | `0` | 已选商品件数；为 0 时结算/删除按钮禁用 |
| totalPrice | `number \| string` | `0` | 合计金额。字符串按 parseFloat 解析；无法转成有限数字时按 0 显示。始终保留两位小数 |
| currency | `string` | `'¥'` | 货币符号 |
| isEdit | `boolean` | `false` | 是否编辑（管理）模式：隐藏合计并显示删除按钮 |
| checkoutText | `string` | `''` | 结算按钮文案；为空时使用语言包文案：中文「结算」，英文「Checkout」。已选件数大于 0 时文案后追加 `(件数)` |
| deleteText | `string` | `''` | 删除按钮文案；为空时使用语言包文案：中文「删除」，英文「Delete」 |
| isDisabled | `boolean` | `false` | 是否禁用结算/删除 |
| isFixed | `boolean` | `true` | 是否固定在底部 |
| isSafeArea | `boolean` | `true` | 是否适配底部安全区 |
| zIndex | `number` | `100` | 固定定位的层级 |
| ariaLabel | `string` | `''` | 无障碍标签；为空时使用语言包文案：中文「购物车结算栏」，英文「Cart bar」 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| update:isCheckedAll | `(value: boolean)` | 全选状态变化（v-model:is-checked-all） |
| onCheckAll | `(value: boolean)` | 点击全选 |
| onCheckout | - | 点击结算（禁用或未选商品时不触发） |
| onDelete | - | 编辑模式下点击删除（禁用或未选商品时不触发） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| totalText | `string` | 合计金额（两位小数字符串） |
| toggleAll | `() => void` | 切换全选 |
