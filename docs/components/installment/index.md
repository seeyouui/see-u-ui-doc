---
layout: doc
outline: deep
title: Installment 分期付款
titleTemplate: SeeYouUI - Installment 分期付款
description: SeeYouUI 组件库 seeInstallment 分期付款组件
iframeSrc: /pages/seeInstallment/index
---

# Installment 分期付款

分期付款选择：展示分期金额与多个分期方案，自动计算每期应还金额与手续费，支持免息标记、选中状态（v-model）与确认按钮，常用于收银台、商品详情与账单分期。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-installment
    v-model="periods"
    :amount="1200"
    :plans="plans"
    @onChange="onChange"
    @onConfirm="onConfirm"
  />
</template>

<script setup>
import { ref } from 'vue'

const periods = ref(3)
const plans = [
  { periods: 3 },
  { periods: 6, feeRate: 0.045 },
  { periods: 12, feeRate: 0.075 }
]
const onChange = (value, option) => console.log('change', value, option)
const onConfirm = (value, option) => console.log('confirm', value, option)
<\/script>
```

每个方案的手续费 = 分期金额 × 手续费率，每期应还金额 =（分期金额 + 手续费）÷ 期数，两者都按 decimals 指定的小数位四舍五入。方案未设置 feeRate 时使用组件的 feeRate。手续费为 0 的方案显示“免息”角标。

点击方案触发 update:modelValue 与 onChange，参数为期数与计算后的方案对象；再次点击当前已选中的方案不会重复触发。点击确认按钮触发 onConfirm，参数相同。

## 数值规则

- amount 会限制为不小于 0；无法转成有限数字（如 NaN、Infinity）时按 0 处理。
- feeRate 与方案的 feeRate 会限制为不小于 0；无法转成有限数字时按 0 处理。
- decimals 会向下取整并限制在 0-4 之间；无法转成有限数字时按 2 处理。
- 方案的 periods 会向下取整，小于 1、无法转成有限数字或与前面方案重复的期数会被忽略。plans 不是数组时按空列表处理，没有有效方案时显示“暂无可用分期方案”并隐藏确认按钮。
- modelValue 未匹配任何有效方案时，默认选中第一个有效方案。

## 统一手续费率与自定义

```vue
<template>
  <see-installment :amount="999" :fee-rate="0.02" />
  <see-installment :amount="100" currency="$" :decimals="0" :plans="[{ periods: 2, label: '推荐' }]" title="先用后付" confirm-text="去分期" />
</template>
```

不传 plans 时默认提供 3、6、12 期三个方案。

## 隐藏确认按钮与禁用

```vue
<template>
  <see-installment :amount="600" :is-show-confirm="false" />
  <see-installment :amount="600" :model-value="6" is-disabled />
</template>
```

isDisabled 为 true 时不能切换方案，也不能点击确认按钮。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `amount` | `number` | `0` | 分期金额。限制为不小于 0；无法转成有限数字时按 0 处理 |
| `plans` | `InstallmentPlan[]` | `[{ periods: 3 }, { periods: 6 }, { periods: 12 }]` | 分期方案列表，每项包含 periods、可选的 feeRate 与 label；无效或重复期数会被忽略 |
| `feeRate` | `number` | `0` | 默认手续费率（方案未单独设置 feeRate 时使用）。限制为不小于 0；无法转成有限数字时按 0 处理 |
| `modelValue` | `number` | `0` | 当前选中的期数（v-model）；未匹配任何有效方案时选中第一个有效方案 |
| `currency` | `string` | `'¥'` | 货币符号 |
| `decimals` | `number` | `2` | 金额小数位数。向下取整并限制在 0-4 之间；无法转成有限数字时按 2 处理 |
| `title` | `string` | `''` | 标题；为空时使用内置文案 |
| `confirmText` | `string` | `''` | 确认按钮文案；为空时使用内置文案 |
| `isShowConfirm` | `boolean` | `true` | 是否显示确认按钮 |
| `isDisabled` | `boolean` | `false` | 是否禁用选择与确认 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由标题与分期金额以空格拼接 |

## InstallmentOption

`onChange`、`onConfirm` 和 expose 的 `options` 使用计算后的方案。

| 字段 | 类型 | 说明 |
|------|------|------|
| periods | `number` | 分期期数。由方案的 periods 向下取整得到 |
| monthly | `number` | 每期应还金额，等于（分期金额 + 手续费）÷ 期数，并按 decimals 指定的小数位四舍五入 |
| fee | `number` | 手续费总额，等于分期金额 × 手续费率，并按 decimals 指定的小数位四舍五入 |
| feeRate | `number` | 实际使用的手续费率。方案未设置 feeRate 时使用组件的 feeRate；限制为不小于 0，无法转成有限数字时按 0 处理 |
| free | `boolean` | 手续费小于等于 0 时为 true，此时显示免息角标 |
| label | `string` | 方案说明。方案未设置 label 时为空字符串 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `update:modelValue` | `periods: number` | 选中方案变化时触发（v-model） |
| `onChange` | `periods: number, option: InstallmentOption` | 点击其他方案时触发，option 为计算后的方案 |
| `onConfirm` | `periods: number, option: InstallmentOption` | 点击确认按钮时触发（禁用时不触发） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `selected` | `number` | 当前选中的期数（未匹配时为第一个有效方案，无方案时为 0） |
| `options` | `InstallmentOption[]` | 计算后的有效方案列表 |
