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
| checkedCount | `number` | `0` | 已选商品件数；规范化后为 0 时结算/删除按钮禁用。`NaN`、无穷大或负数按 0 处理，小数向下取整。数字字符串会转为数字 |
| totalPrice | `number \| string` | `0` | 合计金额。字符串按 parseFloat 解析；负数、`NaN`、无穷大或非数字按 `0.00` 显示。始终保留两位小数 |
| currency | `string` | `'¥'` | 货币符号。`null` 或 `undefined` 显示为空 |
| isEdit | `boolean` | `false` | 是否编辑（管理）模式：隐藏合计并显示删除按钮 |
| checkoutText | `string` | `''` | 结算按钮文案；为空时使用语言包文案：中文「结算」，英文「Checkout」。已选件数大于 0 时文案后追加 `(件数)` |
| deleteText | `string` | `''` | 删除按钮文案；为空时使用语言包文案：中文「删除」，英文「Delete」 |
| isDisabled | `boolean` | `false` | 是否禁用。禁用时结算/删除不触发，全选切换也会被忽略 |
| isFixed | `boolean` | `true` | 是否固定在底部 |
| isSafeArea | `boolean` | `true` | 是否适配底部安全区 |
| zIndex | `number` | `100` | 固定定位的层级 |
| ariaLabel | `string` | `''` | 无障碍标签；为空时使用语言包文案：中文「购物车结算栏」，英文「Cart bar」 |

## 键盘与无障碍

全选框带有 `role="checkbox"` 和 `aria-disabled`。结算和删除按钮带有 `role="button"`。未禁用时 `tabindex` 为 `0`，禁用时为 `-1`，因此会移出 Tab 顺序。结算和删除在组件禁用或规范化后的已选件数为 0 时视为禁用。

H5 下，在全选框、结算按钮或删除按钮上按 Enter 或 Space 会执行对应操作。Space 不会滚动页面，按键重复（`repeat`）会被忽略。禁用时的键盘操作同样不会生效。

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
