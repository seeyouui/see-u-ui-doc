---
layout: doc
outline: deep
title: BookingCard 预约卡片
titleTemplate: SeeYouUI - BookingCard 预约卡片
description: SeeYouUI 组件库 seeBookingCard 预约卡片组件
iframeSrc: /pages/seeBookingCard/index
---

# BookingCard 预约卡片

预约卡片：展示预约项目、副标题、日期、时段、地点、联系人、人数、预约编号与状态，支持待确认/已确认/已完成/已取消状态，以及取消预约与查看详情按钮，常用于服务预约、场地预订与到店预约记录。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-booking-card
    title="精致洗剪吹"
    subtitle="静安旗舰店"
    date-text="2026-12-26"
    time-text="14:00-15:00"
    location="上海市静安区南京西路 100 号"
    contact="张三 138****0000"
    :people="2"
    booking-no="BK20261226001"
    status="confirmed"
    @onCancel="onCancel"
    @onDetail="onDetail"
    @onClick="onClick"
  />
</template>

<script setup>
const onCancel = () => console.log('cancel')
const onDetail = () => console.log('detail')
const onClick = () => console.log('click')
<\/script>
```

日期与时段会以空格拼接显示在同一行；subtitle、location、contact、bookingNo 为空时不显示对应内容。点击取消预约触发 onCancel，点击查看详情触发 onDetail，两者都不会触发 onClick；点击卡片其他区域触发 onClick。

## 状态

```vue
<template>
  <see-booking-card title="羽毛球场地 3 号场" date-text="2026-12-27" time-text="19:00-20:00" status="pending" />
  <see-booking-card title="肩颈按摩 60 分钟" date-text="2026-12-20" time-text="10:00-11:00" status="completed" />
  <see-booking-card title="口腔检查" date-text="2026-12-18" time-text="09:30-10:00" status="cancelled" />
</template>
```

取消预约按钮只在 pending 或 confirmed 状态且未禁用时显示；completed 与 cancelled 状态下只显示查看详情按钮。非法的 status 回退为 pending。可通过 statusText 自定义状态文案。

## 隐藏按钮与禁用

```vue
<template>
  <see-booking-card title="精致洗剪吹" status="confirmed" :is-show-cancel="false" />
  <see-booking-card title="精致洗剪吹" status="confirmed" is-disabled />
</template>
```

isShowCancel 与 isShowDetail 可分别隐藏按钮，两个按钮都隐藏时不渲染底部操作区。isDisabled 为 true 时隐藏操作区，且点击卡片不触发 onClick。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | `string` | `''` | 预约项目名称 |
| `subtitle` | `string` | `''` | 副标题（如门店或服务说明）；为空时不显示 |
| `dateText` | `string` | `''` | 预约日期文案 |
| `timeText` | `string` | `''` | 预约时段文案；与日期都为空时不显示预约时间行 |
| `location` | `string` | `''` | 地点；为空时不显示 |
| `contact` | `string` | `''` | 联系人；为空时不显示 |
| `people` | `number` | `0` | 预约人数。向下取整后小于等于 0 时不显示；无法转成有限数字时不显示 |
| `bookingNo` | `string` | `''` | 预约编号；为空时不显示 |
| `status` | `'pending' \\| 'confirmed' \\| 'completed' \\| 'cancelled'` | `'pending'` | 状态；非法值回退为 pending |
| `statusText` | `string` | `''` | 自定义状态文案；为空时按状态使用内置文案 |
| `cancelText` | `string` | `''` | 取消按钮文案；为空时使用内置文案 |
| `detailText` | `string` | `''` | 详情按钮文案；为空时使用内置文案 |
| `isShowCancel` | `boolean` | `true` | 是否显示取消按钮 |
| `isShowDetail` | `boolean` | `true` | 是否显示详情按钮 |
| `isDisabled` | `boolean` | `false` | 是否禁用点击并隐藏操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由项目名称、状态文案、日期与时段以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onCancel` | - | 点击取消预约按钮（不会触发 onClick） |
| `onDetail` | - | 点击查看详情按钮（不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `BookingCardStatus` | 当前状态（非法值回退为 pending） |
| `statusText` | `string` | 当前状态文案 |
| `canCancel` | `boolean` | 取消按钮当前是否可点击 |
