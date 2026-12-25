---
layout: doc
outline: deep
title: Refund 退款进度
titleTemplate: SeeYouUI - Refund 退款进度
description: SeeYouUI 组件库 seeRefund 退款进度组件
iframeSrc: /pages/seeRefund/index
---

# Refund 退款进度

退款/售后进度卡片：退款状态与说明、退款金额、退款原因、退款单号（可复制）以及退款进度节点。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-refund
    status="processing"
    description="商家将在 48 小时内处理"
    :amount="99"
    reason="不想要了"
    refund-no="R20261218001"
    @onCopy="onCopy"
  />
</template>

<script setup>
const onCopy = (no) => console.log(no)
</script>
```

## 带进度节点

```vue
<template>
  <see-refund status="processing" :amount="99" :steps="steps" :current="1" />
</template>

<script setup>
const steps = [
  { title: '提交申请', time: '12-18 10:00' },
  { title: '商家审核', time: '12-18 15:20' },
  { title: '退款到账' }
]
</script>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| status | `'applied' \| 'processing' \| 'returning' \| 'refunded' \| 'rejected'` | `'applied'` | 退款状态 |
| statusText | `string` | `''` | 自定义状态文案；为空时按 status 使用语言包内置文案（如中文「退款申请已提交」，英文「Refund requested」） |
| description | `string` | `''` | 状态说明 |
| amount | `number \| string` | `''` | 退款金额；为空字符串时不显示。显示时保留两位小数；无法转成有限数字时显示 `0.00` |
| currency | `string` | `'¥'` | 货币符号 |
| reason | `string` | `''` | 退款原因 |
| refundNo | `string` | `''` | 退款单号 |
| isCopyable | `boolean` | `true` | 是否显示复制退款单号 |
| steps | `RefundStep[]` | `[]` | 退款进度节点（`{ title, time? }`，按时间顺序） |
| current | `number` | `-1` | 当前进度节点下标（0 起，-1 表示最后一个节点） |
| ariaLabel | `string` | `''` | 无障碍标签；为空时由状态文案、状态说明与退款单号中的非空项以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| onClick | - | 点击卡片 |
| onCopy | `(refundNo: string)` | 复制退款单号成功（不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| statusLabel | `string` | 当前状态文案 |
| copy | `() => void` | 复制退款单号 |
