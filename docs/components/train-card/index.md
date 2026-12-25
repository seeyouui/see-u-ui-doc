---
layout: doc
outline: deep
title: TrainCard 火车票卡片
titleTemplate: SeeYouUI - TrainCard 火车票卡片
description: SeeYouUI 组件库 seeTrainCard 火车票卡片组件
iframeSrc: /pages/seeTrainCard/index
---

# TrainCard 火车票卡片

火车票卡片：展示车次号、车次类型、出发日期、出发/到达时间与车站、历时、跨天标记、检票口、车厢、座位、席别、乘车人与票价，支持待支付/已出票/已发车/已到达/已退票状态与操作按钮，常用于火车票订单、行程列表与出行提醒。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-train-card
    train-no="G1234"
    train-type="高铁"
    date-text="12-25 周五"
    depart-time="08:00"
    arrive-time="12:28"
    from-station="上海虹桥"
    to-station="北京南"
    duration-text="4时28分"
    gate="A12"
    carriage="05"
    seat="12A"
    seat-class="二等座"
    passenger="张三"
    :price="553"
    @onAction="onAction"
    @onClick="onClick"
  />
</template>

<script setup>
const onAction = (status) => console.log('action', status)
const onClick = () => console.log('click')
</script>
```

trainType、dateText 与 durationText 为空时分别不显示车次类型、出发日期与历时。dayOffset 为空时不显示跨天标记，跨天时可传入如 `+1` 的文案。gate、carriage、seat、seatClass 与 passenger 为空的项不显示；全部为空时不显示信息行。

点击操作按钮触发 onAction，参数为当前状态（非法状态回退为 ticketed），且不会触发 onClick；点击卡片其他区域触发 onClick。

## 数值规则

- price 会限制为不小于 0；无法转成有限数字（如 NaN、Infinity）时按 0 处理，并按 decimals 指定的小数位数格式化。
- decimals 会向下取整并限制在 0-4 之间；无法转成有限数字时按 2 处理。

## 状态

```vue
<template>
  <see-train-card train-no="D2286" depart-time="18:10" arrive-time="20:05" from-station="杭州东" to-station="南京南" :price="117.5" status="pending" />
  <see-train-card train-no="Z282" depart-time="21:20" arrive-time="07:45" day-offset="+1" from-station="北京" to-station="西安" :price="263.5" status="departed" />
  <see-train-card train-no="G7" depart-time="09:00" arrive-time="13:28" from-station="北京南" to-station="上海虹桥" :price="553" status="arrived" />
  <see-train-card train-no="G101" depart-time="10:00" arrive-time="11:30" from-station="上海" to-station="南京" :price="134.5" status="refunded" />
</template>
```

状态标签按状态显示：pending 为“待支付”，ticketed 为“已出票”，departed 为“已发车”，arrived 为“已到达”，refunded 为“已退票”。操作按钮文案：pending 为“去支付”，ticketed 为“查看车票”，departed 为“查看详情”，arrived 为“再次购买”，refunded 为“已退票”。refunded 状态下出发/到达时间与票价显示删除线，按钮置灰且点击不触发 onAction。非法的 status 回退为 ticketed。可通过 buttonText 自定义按钮文案。

## 隐藏按钮与禁用

```vue
<template>
  <see-train-card train-no="G1234" depart-time="08:00" arrive-time="12:28" :price="553" :is-show-button="false" />
  <see-train-card train-no="G88" depart-time="07:30" arrive-time="09:10" :price="74.5" status="pending" is-disabled />
</template>
```

isDisabled 为 true 时操作按钮置灰且点击不触发 onAction，点击卡片也不触发 onClick。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `trainNo` | `string` | `''` | 车次号 |
| `trainType` | `string` | `''` | 车次类型文案（如 高铁、动车）；为空时不显示 |
| `dateText` | `string` | `''` | 出发日期文案；为空时不显示 |
| `departTime` | `string` | `''` | 出发时间 |
| `arriveTime` | `string` | `''` | 到达时间 |
| `fromStation` | `string` | `''` | 出发站 |
| `toStation` | `string` | `''` | 到达站 |
| `durationText` | `string` | `''` | 历时文案；为空时不显示 |
| `dayOffset` | `string` | `''` | 跨天文案（如 +1）；为空时不显示 |
| `gate` | `string` | `''` | 检票口；为空时不显示 |
| `carriage` | `string` | `''` | 车厢号；为空时不显示 |
| `seat` | `string` | `''` | 座位号；为空时不显示 |
| `seatClass` | `string` | `''` | 席别；为空时不显示 |
| `passenger` | `string` | `''` | 乘车人；为空时不显示 |
| `price` | `number \| string` | `0` | 票价。限制为不小于 0；无法转成有限数字时按 0 处理 |
| `decimals` | `number` | `2` | 价格小数位数。向下取整并限制在 0-4 之间；无法转成有限数字时按 2 处理 |
| `currency` | `string` | `'¥'` | 货币符号 |
| `status` | `'pending' \| 'ticketed' \| 'departed' \| 'arrived' \| 'refunded'` | `'ticketed'` | 状态；非法值回退为 ticketed |
| `buttonText` | `string` | `''` | 自定义按钮文案；为空时按状态使用内置文案 |
| `isShowButton` | `boolean` | `true` | 是否显示操作按钮 |
| `isDisabled` | `boolean` | `false` | 是否禁用点击与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由“火车票”、车次号、出发站、到达站与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onAction` | `status: TrainCardStatus` | 点击操作按钮（不会触发 onClick；已退票或禁用时不触发） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `TrainCardStatus` | 当前状态（非法值回退为 ticketed） |
| `price` | `string` | 格式化后的票价（不含货币符号） |
