---
layout: doc
outline: deep
title: FlightCard 航班卡片
titleTemplate: SeeYouUI - FlightCard 航班卡片
description: SeeYouUI 组件库 seeFlightCard 航班卡片组件
iframeSrc: /pages/seeFlightCard/index
---

# FlightCard 航班卡片

航班卡片：展示航司、航班号、出发/到达机场与时间、飞行时长、经停、跨天标记、舱位、登机口与座位，支持计划/登机中/已起飞/已到达/延误/已取消状态与操作按钮，常用于机票订单、行程列表与航班动态。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-flight-card
    airline="东方航空"
    flight-no="MU5101"
    date-text="2026-12-25 周五"
    from-code="SHA"
    from-city="上海虹桥"
    to-code="PEK"
    to-city="北京首都"
    depart-time="08:30"
    arrive-time="10:45"
    duration-text="2h15m"
    cabin="经济舱"
    @onAction="onAction"
    @onClick="onClick"
  />
</template>

<script setup>
const onAction = (status) => console.log('action', status)
const onClick = () => console.log('click')
</script>
```

airline、dateText、fromCity、toCity 与 durationText 为空时分别不显示对应内容。cabin、gate 与 seat 都为空时不显示底部信息行，否则只显示不为空的项。

点击操作按钮触发 onAction，参数为当前状态（非法状态回退为 scheduled），且不会触发 onClick；点击卡片其他区域触发 onClick。

## 经停与跨天规则

- stops 与 dayOffset 会先转成数字，再向下取整并限制为不小于 0；无法转成有限数字（如 NaN、Infinity）时按 0 处理。
- stops 为 0 时航线中间显示“直飞”，大于 0 时显示“经停 N 次”。
- dayOffset 大于 0 时，在到达时间右上角显示 +N，表示到达日期跨天。

## 状态

```vue
<template>
  <see-flight-card flight-no="CA1831" from-code="PEK" to-code="CAN" depart-time="21:10" arrive-time="00:25" :day-offset="1" gate="C12" seat="32A" status="boarding" />
  <see-flight-card flight-no="CZ3101" from-code="CAN" to-code="SHA" depart-time="12:00" arrive-time="14:20" :stops="1" status="delayed" />
  <see-flight-card flight-no="HU7601" from-code="HAK" to-code="PEK" depart-time="09:00" arrive-time="12:40" status="cancelled" />
</template>
```

状态标签按状态显示：scheduled 为“计划”，boarding 为“登机中”，departed 为“已起飞”，arrived 为“已到达”，delayed 为“延误”，cancelled 为“已取消”。操作按钮文案：boarding 为“登机牌”，cancelled 为“已取消”，其他状态为“航班详情”。cancelled 状态下出发与到达时间显示删除线，按钮置灰且点击不触发 onAction。非法的 status 回退为 scheduled。可通过 buttonText 自定义按钮文案。

## 隐藏按钮与禁用

```vue
<template>
  <see-flight-card flight-no="MU5102" from-code="PEK" to-code="SHA" :is-show-button="false" />
  <see-flight-card flight-no="MU5102" from-code="PEK" to-code="SHA" is-disabled />
</template>
```

isDisabled 为 true 时操作按钮置灰且点击不触发 onAction，点击卡片也不触发 onClick。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `airline` | `string` | `''` | 航空公司名称；为空时不显示 |
| `flightNo` | `string` | `''` | 航班号 |
| `dateText` | `string` | `''` | 出发日期文案；为空时不显示 |
| `fromCode` | `string` | `''` | 出发机场代码 |
| `fromCity` | `string` | `''` | 出发城市；为空时不显示 |
| `toCode` | `string` | `''` | 到达机场代码 |
| `toCity` | `string` | `''` | 到达城市；为空时不显示 |
| `departTime` | `string` | `''` | 出发时间 |
| `arriveTime` | `string` | `''` | 到达时间 |
| `durationText` | `string` | `''` | 飞行时长文案；为空时不显示 |
| `stops` | `number \| string` | `0` | 经停次数。向下取整并限制为不小于 0；无法转成有限数字时按 0 处理；为 0 时显示“直飞” |
| `dayOffset` | `number \| string` | `0` | 到达跨天天数。向下取整并限制为不小于 0；无法转成有限数字时按 0 处理；大于 0 时显示 +N |
| `cabin` | `string` | `''` | 舱位；为空时不显示 |
| `gate` | `string` | `''` | 登机口；为空时不显示 |
| `seat` | `string` | `''` | 座位号；为空时不显示 |
| `status` | `'scheduled' \| 'boarding' \| 'departed' \| 'arrived' \| 'delayed' \| 'cancelled'` | `'scheduled'` | 状态；非法值回退为 scheduled |
| `buttonText` | `string` | `''` | 自定义按钮文案；为空时按状态使用内置文案 |
| `isShowButton` | `boolean` | `true` | 是否显示操作按钮 |
| `isDisabled` | `boolean` | `false` | 是否禁用点击与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由“航班”、航班号、出发机场代码、到达机场代码、出发时间与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onAction` | `status: FlightCardStatus` | 点击操作按钮（不会触发 onClick；已取消或禁用时不触发） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `FlightCardStatus` | 当前状态（非法值回退为 scheduled） |
| `stops` | `number` | 规范化后的经停次数 |
| `dayOffset` | `number` | 规范化后的跨天天数 |
