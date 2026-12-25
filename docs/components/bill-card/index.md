---
layout: doc
outline: deep
title: BillCard 账单卡片
titleTemplate: SeeYouUI - BillCard 账单卡片
description: SeeYouUI 组件库 seeBillCard 账单卡片组件
iframeSrc: /pages/seeBillCard/index
---

# BillCard 账单卡片

账单卡片：展示账单标题、账单号（可复制）、账期、应缴金额、缴费截止日期与逾期天数，支持待缴费/已缴费/已逾期/已退款状态与操作按钮，常用于水电燃气账单、信用卡账单与缴费记录列表。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-bill-card
    title="12 月电费账单"
    bill-no="BILL202612250001"
    period="2026-12-01 至 2026-12-31"
    :amount="236.5"
    due-date="2027-01-10"
    @onAction="onAction"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onAction = (status) => console.log('action', status)
const onCopy = (no) => console.log('copy', no)
const onClick = () => console.log('click')
</script>
```

billNo 为空时不显示账单号与复制按钮；period 为空时不显示账期；dueDate 为空时不显示缴费截止日期；period、dueDate 都为空且不显示逾期天数时，不显示信息区。currency 为空字符串时不显示货币符号。

点击操作按钮触发 onAction，参数为当前状态（非法状态回退为 unpaid），且不会触发 onClick；点击卡片其他区域触发 onClick。

## 复制账单号

点击复制按钮通过 `uni.setClipboardData` 复制账单号，复制成功后触发 onCopy，参数为账单号；复制按钮的点击不会触发 onClick。isCopyable 为 false 时不显示复制按钮，可通过 copyText 自定义复制按钮文案。isDisabled 为 true 时不显示复制按钮，调用 expose 的 copy 也不会复制。

## 金额与逾期规则

- amount 会先转成数字；负数按 0 处理，无法转成有限数字（如 NaN、Infinity）时按 0 处理。
- decimals 会先转成数字，再向下取整并限制在 0-4 之间；无法转成有限数字时按 2 处理。金额按 decimals 位小数四舍五入显示。
- overdueDays 会先转成数字，再向下取整并限制为不小于 0；无法转成有限数字时按 0 处理。
- 仅当 status 为 overdue 且规范化后的 overdueDays 大于 0 时，显示“已逾期 N 天”。

## 状态

```vue
<template>
  <see-bill-card title="11 月水费账单" bill-no="BILL202611250002" :amount="58" due-date="2026-12-10" :overdue-days="15" status="overdue" />
  <see-bill-card title="11 月燃气账单" bill-no="BILL202611250003" :amount="120.8" status="paid" />
  <see-bill-card title="10 月宽带账单" bill-no="BILL202610250004" :amount="99" status="refunded" />
</template>
```

状态标签按状态显示：unpaid 为“待缴费”，paid 为“已缴费”，overdue 为“已逾期”，refunded 为“已退款”。操作按钮文案：unpaid 为“去缴费”，overdue 为“立即缴费”，paid 为“查看账单”，refunded 为“查看退款”。非法的 status 回退为 unpaid。可通过 buttonText 自定义按钮文案。

## 隐藏按钮与禁用

```vue
<template>
  <see-bill-card title="12 月物业费账单" :amount="320" :is-show-button="false" />
  <see-bill-card title="12 月物业费账单" bill-no="BILL202612250005" :amount="320" is-disabled />
</template>
```

isDisabled 为 true 时操作按钮置灰且点击不触发 onAction，点击卡片也不触发 onClick，复制按钮不显示。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | `string` | `''` | 账单标题 |
| `billNo` | `string` | `''` | 账单号；为空时不显示 |
| `period` | `string` | `''` | 账期文案；为空时不显示 |
| `amount` | `number \| string` | `0` | 应缴金额。负数按 0 处理；无法转成有限数字时按 0 处理 |
| `decimals` | `number \| string` | `2` | 金额小数位数。向下取整并限制在 0-4；无法转成有限数字时按 2 处理 |
| `currency` | `string` | `'¥'` | 货币符号；为空字符串时不显示 |
| `dueDate` | `string` | `''` | 缴费截止日期文案；为空时不显示 |
| `overdueDays` | `number \| string` | `0` | 逾期天数。向下取整并限制为不小于 0；无法转成有限数字时按 0 处理；仅 overdue 状态且大于 0 时显示 |
| `status` | `'unpaid' \| 'paid' \| 'overdue' \| 'refunded'` | `'unpaid'` | 状态；非法值回退为 unpaid |
| `buttonText` | `string` | `''` | 自定义按钮文案；为空时按状态使用内置文案 |
| `copyText` | `string` | `''` | 自定义复制按钮文案；为空时使用内置文案 |
| `isCopyable` | `boolean` | `true` | 是否显示复制账单号按钮 |
| `isShowButton` | `boolean` | `true` | 是否显示操作按钮 |
| `isDisabled` | `boolean` | `false` | 是否禁用点击、复制与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由“账单”、标题、账单号与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onAction` | `status: BillCardStatus` | 点击操作按钮（不会触发 onClick；禁用时不触发） |
| `onCopy` | `billNo: string` | 复制账单号成功后触发（不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `BillCardStatus` | 当前状态（非法值回退为 unpaid） |
| `amount` | `number` | 规范化后的应缴金额 |
| `amountText` | `string` | 格式化后的金额文本（不含货币符号） |
| `copy` | `() => void` | 复制账单号（禁用或不可复制时不执行） |
