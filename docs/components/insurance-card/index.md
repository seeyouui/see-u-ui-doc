---
layout: doc
outline: deep
title: InsuranceCard 保单卡片
titleTemplate: SeeYouUI - InsuranceCard 保单卡片
description: SeeYouUI 组件库 seeInsuranceCard 保单卡片组件
iframeSrc: /pages/seeInsuranceCard/index
---

# InsuranceCard 保单卡片

保单卡片：展示保单名称、保单号（可复制）、被保险人、保障期限、保额、保费与剩余保障天数，支持待生效/保障中/已过期/已退保状态与操作按钮，常用于保险订单、保单列表与理赔入口。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-insurance-card
    policy-name="综合意外险"
    policy-no="P202612250001"
    insured="张三"
    start-date="2026-01-01"
    end-date="2026-12-31"
    :coverage="500000"
    :premium="128"
    :days-left="30"
    status="active"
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

policyNo 为空时不显示保单号与复制按钮；insured 为空时不显示被保险人；startDate 与 endDate 都为空时不显示保障期限，只有其中一个时另一个位置留空，显示为“开始 ~ 结束”。被保险人与保障期限都不显示时，不显示信息区。保额或保费规范化后为 0 时不显示对应金额；两者都不显示时，不显示金额区。currency 为空字符串时只显示金额数字。

点击操作按钮触发 onAction，参数为当前状态（非法状态回退为 pending），且不会触发 onClick；点击卡片其他区域触发 onClick。

## 复制保单号

点击复制按钮通过 `uni.setClipboardData` 复制保单号，复制成功后触发 onCopy，参数为保单号；复制按钮的点击不会触发 onClick。isCopyable 为 false 时不显示复制按钮，可通过 copyText 自定义复制按钮文案。isDisabled 为 true 时不显示复制按钮，调用 expose 的 copy 也不会复制。

## 金额与剩余保障天数规则

- coverage 与 premium 会先转成数字；负数按 0 处理，无法转成有限数字（如 NaN、Infinity）时按 0 处理。
- decimals 会先转成数字，再向下取整并限制在 0-4 之间；无法转成有限数字时按 2 处理。保额与保费按 decimals 位小数四舍五入显示。
- daysLeft 会先转成数字，再向下取整；负数、无法转成有限数字或未传入时视为未设置（expose 的 daysLeft 为 -1）。
- 剩余保障天数“剩余保障 N 天”仅在 status 为 active 且 daysLeft 已设置时显示，0 也会显示为“剩余保障 0 天”。

## 状态

```vue
<template>
  <see-insurance-card policy-name="百万医疗险" policy-no="P202612250002" insured="李四" :coverage="1000000" :premium="368" status="pending" />
  <see-insurance-card policy-name="家财险" policy-no="P202512250003" insured="王五" :coverage="200000" :premium="99.5" status="expired" />
  <see-insurance-card policy-name="旅行险" policy-no="P202512250004" insured="赵六" :premium="39" status="surrendered" />
</template>
```

状态标签按状态显示：pending 为“待生效”，active 为“保障中”，expired 为“已过期”，surrendered 为“已退保”。操作按钮文案：pending 为“查看保单”，active 为“申请理赔”，expired 为“续保”，surrendered 为“查看详情”。非法的 status 回退为 pending。可通过 buttonText 自定义按钮文案。

## 隐藏按钮与禁用

```vue
<template>
  <see-insurance-card policy-name="车险" policy-no="P202612250005" :coverage="2000000" :days-left="120" status="active" :is-show-button="false" />
  <see-insurance-card policy-name="车险" policy-no="P202612250005" :coverage="2000000" :days-left="120" status="active" is-disabled />
</template>
```

isShowButton 为 false 且不显示剩余保障天数时，不显示底部区域。isDisabled 为 true 时操作按钮置灰且点击不触发 onAction，点击卡片也不触发 onClick，复制按钮不显示。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `policyName` | `string` | `''` | 保单名称 |
| `policyNo` | `string` | `''` | 保单号；为空时不显示 |
| `insured` | `string` | `''` | 被保险人；为空时不显示 |
| `startDate` | `string` | `''` | 保障开始日期文案 |
| `endDate` | `string` | `''` | 保障结束日期文案 |
| `coverage` | `number \| string` | `0` | 保额。负数按 0 处理；无法转成有限数字时按 0 处理；规范化后为 0 时不显示 |
| `premium` | `number \| string` | `0` | 保费。负数按 0 处理；无法转成有限数字时按 0 处理；规范化后为 0 时不显示 |
| `decimals` | `number \| string` | `2` | 金额小数位数。向下取整并限制在 0-4；无法转成有限数字时按 2 处理 |
| `currency` | `string` | `'¥'` | 货币符号 |
| `daysLeft` | `number \| string` | `-1` | 剩余保障天数。向下取整；负数或无法转成有限数字时视为未设置；仅 active 状态且已设置时显示 |
| `status` | `'pending' \| 'active' \| 'expired' \| 'surrendered'` | `'pending'` | 状态；非法值回退为 pending |
| `buttonText` | `string` | `''` | 自定义按钮文案；为空时按状态使用内置文案 |
| `copyText` | `string` | `''` | 自定义复制按钮文案；为空时使用内置文案 |
| `isCopyable` | `boolean` | `true` | 是否显示复制保单号按钮 |
| `isShowButton` | `boolean` | `true` | 是否显示操作按钮 |
| `isDisabled` | `boolean` | `false` | 是否禁用点击、复制与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由“保单”、保单名称、保单号与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onAction` | `status: InsuranceCardStatus` | 点击操作按钮（不会触发 onClick；禁用时不触发） |
| `onCopy` | `policyNo: string` | 复制保单号成功后触发（不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `InsuranceCardStatus` | 当前状态（非法值回退为 pending） |
| `coverage` | `number` | 规范化后的保额 |
| `premium` | `number` | 规范化后的保费 |
| `daysLeft` | `number` | 规范化后的剩余保障天数（未设置时为 -1） |
| `copy` | `() => void` | 复制保单号（禁用或不可复制时不执行） |
