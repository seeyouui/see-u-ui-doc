---
layout: doc
outline: deep
title: ReceiptCard 小票卡片
titleTemplate: SeeYouUI - ReceiptCard 小票卡片
description: SeeYouUI 组件库 seeReceiptCard 小票卡片组件
iframeSrc: /pages/seeReceiptCard/index
---

# ReceiptCard 小票卡片

小票卡片：展示商户名称、小票编号、交易时间、明细列表与合计金额，支持待开票/已开票/已作废状态与操作按钮，常用于消费小票、电子凭证与开票记录。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-receipt-card
    merchant="See 咖啡"
    receipt-no="R20261225001"
    time-text="2026-12-25 12:30"
    :amount="36.5"
    :items="items"
    @onAction="onAction"
    @onClick="onClick"
  />
</template>

<script setup>
const items = [
  { label: '拿铁', value: '¥22.00' },
  { label: '可颂', value: '¥14.50' }
]
const onAction = (status) => console.log('action', status)
const onClick = () => console.log('click')
</script>
```

receiptNo 与 timeText 为空时分别不显示小票编号与交易时间行。items 中的每一项包含 label 与 value，显示在编号信息与合计之间。

点击操作按钮触发 onAction，参数为当前状态（非法状态回退为 issued），且不会触发 onClick；点击卡片其他区域触发 onClick。

## 数值与明细规则

- amount 会限制为不小于 0；无法转成有限数字（如 NaN、Infinity）时按 0 处理，并按 decimals 指定的小数位数格式化。
- decimals 会向下取整并限制在 0-4 之间；无法转成有限数字时按 2 处理。
- items 不是数组时按空数组处理；不是对象的明细项会被忽略；label 与 value 都为空的明细项不会显示。label 与 value 会转成字符串显示。

## 状态

```vue
<template>
  <see-receipt-card merchant="See 书店" receipt-no="R20261225002" :amount="58" status="pending" />
  <see-receipt-card merchant="See 超市" receipt-no="R20261225003" :amount="12.8" status="void" />
</template>
```

状态标签与操作按钮文案按状态显示：pending 为“待开票”/“去开票”，issued 为“已开票”/“查看小票”，void 为“已作废”/“已作废”。void 状态下合计金额显示删除线，按钮置灰且点击不触发 onAction。非法的 status 回退为 issued。可通过 buttonText 自定义按钮文案。

## 隐藏按钮与禁用

```vue
<template>
  <see-receipt-card merchant="See 咖啡" :amount="20" :is-show-button="false" />
  <see-receipt-card merchant="See 咖啡" :amount="20" status="pending" is-disabled />
</template>
```

isDisabled 为 true 时操作按钮置灰且点击不触发 onAction，点击卡片也不触发 onClick。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `merchant` | `string` | `''` | 商户名称 |
| `receiptNo` | `string` | `''` | 小票编号；为空时不显示 |
| `timeText` | `string` | `''` | 交易时间文案；为空时不显示 |
| `amount` | `number \| string` | `0` | 合计金额。限制为不小于 0；无法转成有限数字时按 0 处理 |
| `decimals` | `number` | `2` | 金额小数位数。向下取整并限制在 0-4 之间；无法转成有限数字时按 2 处理 |
| `currency` | `string` | `'¥'` | 货币符号 |
| `items` | `ReceiptCardItem[]` | `[]` | 明细列表，每项包含 `label` 与 `value`；非数组按空数组处理，无效项会被忽略 |
| `status` | `'pending' \| 'issued' \| 'void'` | `'issued'` | 状态；非法值回退为 issued |
| `buttonText` | `string` | `''` | 自定义按钮文案；为空时按状态使用内置文案 |
| `isShowButton` | `boolean` | `true` | 是否显示操作按钮 |
| `isDisabled` | `boolean` | `false` | 是否禁用点击与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由“小票”、商户名称、小票编号与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onAction` | `status: ReceiptCardStatus` | 点击操作按钮（不会触发 onClick；已作废或禁用时不触发） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `ReceiptCardStatus` | 当前状态（非法值回退为 issued） |
| `amount` | `string` | 格式化后的合计金额（不含货币符号） |
| `itemCount` | `number` | 有效明细条数 |
