---
layout: doc
outline: deep
title: HotelCard 酒店卡片
titleTemplate: SeeYouUI - HotelCard 酒店卡片
description: SeeYouUI 组件库 seeHotelCard 酒店卡片组件
iframeSrc: /pages/seeHotelCard/index
---

# HotelCard 酒店卡片

酒店卡片：展示酒店图片、名称、评分、房型、地址、入住/离店日期、晚数、房间数、入住人数与总价，支持待支付/已确认/已入住/已完成/已取消状态与操作按钮，常用于酒店订单、行程列表与预订记录。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-hotel-card
    name="See 酒店 静安店"
    :rating="4.8"
    room-type="豪华大床房 · 含双早"
    address="上海市静安区南京西路 100 号"
    check-in="12-25 周五"
    check-out="12-27 周日"
    :nights="2"
    :rooms="1"
    :guests="2"
    :price="1360"
    @onAction="onAction"
    @onClick="onClick"
  />
</template>

<script setup>
const onAction = (status) => console.log('action', status)
const onClick = () => console.log('click')
</script>
```

image 为空时不显示酒店图片；roomType 与 address 为空时分别不显示房型与地址。rooms 与 guests 规范化后都为 0 时不显示房间数与人数行，否则只显示大于 0 的项。

点击操作按钮触发 onAction，参数为当前状态（非法状态回退为 confirmed），且不会触发 onClick；点击卡片其他区域触发 onClick。

## 数值规则

- rating 会限制在 0-5 之间；无法转成有限数字（如 NaN、Infinity）时按 0 处理。评分大于 0 时显示，并保留 1 位小数，例如 4 显示为 4.0。
- nights、rooms 与 guests 会先转成数字，再向下取整并限制为不小于 0；无法转成有限数字时按 0 处理。
- price 会限制为不小于 0；无法转成有限数字时按 0 处理，并按 decimals 指定的小数位数格式化。
- decimals 会向下取整并限制在 0-4 之间；无法转成有限数字时按 2 处理。

## 状态

```vue
<template>
  <see-hotel-card name="See 民宿" check-in="12-30 周三" check-out="12-31 周四" :price="399" status="pending" />
  <see-hotel-card name="See 度假酒店" check-in="12-24 周四" check-out="12-26 周六" :nights="2" :price="1880" status="checkedIn" />
  <see-hotel-card name="See 商务酒店" check-in="12-10 周四" check-out="12-11 周五" :price="520" status="completed" />
  <see-hotel-card name="See 精品酒店" check-in="12-01 周二" check-out="12-02 周三" :price="680" status="cancelled" />
</template>
```

状态标签按状态显示：pending 为“待支付”，confirmed 为“已确认”，checkedIn 为“已入住”，completed 为“已完成”，cancelled 为“已取消”。操作按钮文案：pending 为“去支付”，confirmed 与 checkedIn 为“查看订单”，completed 为“再次预订”，cancelled 为“已取消”。cancelled 状态下入住/离店日期与总价显示删除线，按钮置灰且点击不触发 onAction。非法的 status 回退为 confirmed。可通过 buttonText 自定义按钮文案。

## 隐藏按钮与禁用

```vue
<template>
  <see-hotel-card name="See 酒店" :price="300" :is-show-button="false" />
  <see-hotel-card name="See 酒店" :price="300" status="pending" is-disabled />
</template>
```

isDisabled 为 true 时操作按钮置灰且点击不触发 onAction，点击卡片也不触发 onClick。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `name` | `string` | `''` | 酒店名称 |
| `image` | `string` | `''` | 酒店图片地址；为空时不显示 |
| `rating` | `number \| string` | `0` | 评分。限制在 0-5 之间；无法转成有限数字时按 0 处理；为 0 时不显示 |
| `roomType` | `string` | `''` | 房型；为空时不显示 |
| `address` | `string` | `''` | 酒店地址；为空时不显示 |
| `checkIn` | `string` | `''` | 入住日期文案 |
| `checkOut` | `string` | `''` | 离店日期文案 |
| `nights` | `number \| string` | `1` | 入住晚数。向下取整并限制为不小于 0；无法转成有限数字时按 0 处理 |
| `rooms` | `number \| string` | `1` | 房间数。向下取整并限制为不小于 0；无法转成有限数字时按 0 处理；为 0 时不显示 |
| `guests` | `number \| string` | `0` | 入住人数。向下取整并限制为不小于 0；无法转成有限数字时按 0 处理；为 0 时不显示 |
| `price` | `number \| string` | `0` | 总价。限制为不小于 0；无法转成有限数字时按 0 处理 |
| `decimals` | `number` | `2` | 价格小数位数。向下取整并限制在 0-4 之间；无法转成有限数字时按 2 处理 |
| `currency` | `string` | `'¥'` | 货币符号 |
| `status` | `'pending' \| 'confirmed' \| 'checkedIn' \| 'completed' \| 'cancelled'` | `'confirmed'` | 状态；非法值回退为 confirmed |
| `buttonText` | `string` | `''` | 自定义按钮文案；为空时按状态使用内置文案 |
| `isShowButton` | `boolean` | `true` | 是否显示操作按钮 |
| `isDisabled` | `boolean` | `false` | 是否禁用点击与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由“酒店”、酒店名称、入住日期、离店日期与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onAction` | `status: HotelCardStatus` | 点击操作按钮（不会触发 onClick；已取消或禁用时不触发） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `HotelCardStatus` | 当前状态（非法值回退为 confirmed） |
| `nights` | `number` | 规范化后的入住晚数 |
| `price` | `string` | 格式化后的总价（不含货币符号） |
| `rating` | `number` | 规范化后的评分（0-5） |
