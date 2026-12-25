---
layout: doc
outline: deep
title: ParkingCard 停车卡片
titleTemplate: SeeYouUI - ParkingCard 停车卡片
description: SeeYouUI 组件库 seeParkingCard 停车卡片组件
iframeSrc: /pages/seeParkingCard/index
---

# ParkingCard 停车卡片

停车卡片：展示车牌号、停车场名称、入场时间、停车时长与费用，支持停车中/待缴费/已缴费/已离场状态与操作按钮，常用于停车缴费、停车记录与离场凭证。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-parking-card
    plate="粤B·12345"
    lot-name="万象城停车场"
    entry-time="2026-12-25 10:30"
    :duration="95"
    :fee="12"
    status="unpaid"
    @onAction="onAction"
    @onClick="onClick"
  />
</template>

<script setup>
const onAction = (status) => console.log('action', status)
const onClick = () => console.log('click')
</script>
```

lotName 与 entryTime 为空时分别不显示停车场名称与入场时间行。duration 为停车时长（分钟），不足 1 小时显示为“N 分钟”，整小时显示为“N 小时”，否则显示为“N 小时 M 分钟”。

点击操作按钮触发 onAction，参数为当前状态（非法状态回退为 parking），且不会触发 onClick；点击卡片其他区域触发 onClick。

## 数值规则

- duration 会向下取整并限制为不小于 0；无法转成有限数字（如 NaN、Infinity）时按 0 处理。
- fee 会限制为不小于 0；无法转成有限数字时按 0 处理，并按 decimals 指定的小数位数格式化。
- decimals 会向下取整并限制在 0-4 之间；无法转成有限数字时按 2 处理。

## 状态

```vue
<template>
  <see-parking-card plate="粤B·12345" lot-name="万象城停车场" :duration="95" :fee="12" />
  <see-parking-card plate="沪A·88888" lot-name="虹桥天地停车场" :duration="60" :fee="8" status="paid" />
  <see-parking-card plate="京N·66666" lot-name="国贸商城停车场" :duration="45" :fee="0" status="finished" />
</template>
```

状态标签与操作按钮文案按状态显示：parking 为“停车中”/“查看”，unpaid 为“待缴费”/“去缴费”，paid 为“已缴费”/“已缴费”，finished 为“已离场”/“已离场”。paid 与 finished 状态下按钮置灰且点击不触发 onAction。非法的 status 回退为 parking。可通过 buttonText 自定义按钮文案。

## 隐藏按钮与禁用

```vue
<template>
  <see-parking-card plate="粤B·12345" :duration="30" :fee="5" :is-show-button="false" />
  <see-parking-card plate="浙A·10086" :duration="30" :fee="5" status="unpaid" is-disabled />
</template>
```

isDisabled 为 true 时操作按钮置灰且点击不触发 onAction，点击卡片也不触发 onClick。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `plate` | `string` | `''` | 车牌号 |
| `lotName` | `string` | `''` | 停车场名称；为空时不显示 |
| `entryTime` | `string` | `''` | 入场时间文案；为空时不显示 |
| `duration` | `number` | `0` | 停车时长（分钟）。向下取整并限制为不小于 0；无法转成有限数字时按 0 处理 |
| `fee` | `number \| string` | `0` | 停车费用。限制为不小于 0；无法转成有限数字时按 0 处理 |
| `decimals` | `number` | `2` | 费用小数位数。向下取整并限制在 0-4 之间；无法转成有限数字时按 2 处理 |
| `currency` | `string` | `'¥'` | 货币符号 |
| `status` | `'parking' \| 'unpaid' \| 'paid' \| 'finished'` | `'parking'` | 状态；非法值回退为 parking |
| `buttonText` | `string` | `''` | 自定义按钮文案；为空时按状态使用内置文案 |
| `isShowButton` | `boolean` | `true` | 是否显示操作按钮 |
| `isDisabled` | `boolean` | `false` | 是否禁用点击与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由“停车”、车牌号、停车场名称与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onAction` | `status: ParkingCardStatus` | 点击操作按钮（不会触发 onClick；已缴费、已离场或禁用时不触发） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `ParkingCardStatus` | 当前状态（非法值回退为 parking） |
| `duration` | `number` | 停车时长分钟数（向下取整且不小于 0） |
| `fee` | `string` | 格式化后的费用（不含货币符号） |
