---
layout: doc
outline: deep
title: ShiftCard 排班卡片
titleTemplate: SeeYouUI - ShiftCard 排班卡片
description: SeeYouUI 组件库 seeShiftCard 排班卡片组件
iframeSrc: /pages/seeShiftCard/index
---

# ShiftCard 排班卡片

排班卡片：展示班次名称、班次编号（可复制）、日期与星期、开始/结束时间与时长、地点/岗位、值班人与交接备注，支持待上班/值班中/已完成/已换班/休息状态；待上班显示申请调整与换班按钮，值班中显示交接与签到按钮，已完成/已换班/休息显示查看详情按钮，常用于企业排班、门店与酒店班表、医院护士排班与值班交接。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-shift-card
    title="早班"
    shift-code="SH20261228001"
    date="2026-12-28"
    weekday="周一"
    start-time="08:00"
    end-time="16:00"
    duration="8 小时"
    location="1F 前台"
    assignee="张三"
    status="upcoming"
    @onSwap="onSwap"
    @onRequestChange="onRequestChange"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onSwap = (status) => console.log('swap', status)
const onRequestChange = (status) => console.log('requestChange', status)
const onCopy = (code) => console.log('copy', code)
const onClick = () => console.log('click')
</script>
```

shiftCode 为空时不显示班次编号与复制按钮；date 与 weekday 都为空时不显示日期行，只传其中一个时仅显示该值；startTime、endTime 与 duration 都为空时不显示时间区域，只传部分时缺失的开始/结束时间显示为 -；location、assignee 与 note 为空时分别不显示对应内容，note 最多显示 2 行，超出省略。

待上班时点击申请调整按钮触发 onRequestChange，点击换班按钮触发 onSwap，参数均为当前状态；值班中时点击交接按钮触发 onHandoff，点击签到按钮触发 onCheckIn，参数均为当前状态；已完成、已换班或休息时点击查看详情按钮触发 onDetail，参数为当前状态。这些按钮的点击都不会触发 onClick；点击卡片其他区域触发 onClick。

## 复制班次编号

点击复制按钮通过 `uni.setClipboardData` 复制班次编号，复制成功后触发 onCopy，参数为班次编号；复制按钮的点击不会触发 onClick。isCopyable 为 false 时不显示复制按钮，可通过 copyText 自定义复制按钮文案。isDisabled 为 true 时不显示复制按钮，调用 expose 的 copy 也不会复制。

## 值班中

```vue
<template>
  <see-shift-card
    title="夜班"
    shift-code="SH20261225003"
    date="2026-12-25"
    weekday="周五"
    start-time="22:00"
    end-time="06:00"
    duration="8 小时"
    location="急诊科 护士站"
    assignee="李四"
    note="交接：3 床患者需每小时巡视"
    status="onDuty"
    @onCheckIn="onCheckIn"
    @onHandoff="onHandoff"
  />
</template>

<script setup>
const onCheckIn = (status) => console.log('checkIn', status)
const onHandoff = (status) => console.log('handoff', status)
</script>
```

expose 的 checkIn 与 handoff 仅在 onDuty 状态且未禁用时分别触发 onCheckIn 与 onHandoff，其他情况下调用不会触发事件。

## 状态

```vue
<template>
  <see-shift-card title="中班" shift-code="SH20261224002" date="2026-12-24" weekday="周四" status="completed" @onDetail="onDetail" />
  <see-shift-card title="晚班" shift-code="SH20261226004" date="2026-12-26" weekday="周六" status="swapped" @onDetail="onDetail" />
  <see-shift-card title="休息" date="2026-12-27" weekday="周日" status="off" @onDetail="onDetail" />
</template>

<script setup>
const onDetail = (status) => console.log('detail', status)
</script>
```

状态标签按状态显示：upcoming 为“待上班”，onDuty 为“值班中”，completed 为“已完成”，swapped 为“已换班”，off 为“休息”。upcoming 状态显示“申请调整”与“换班”按钮；onDuty 状态显示“交接”与“签到”按钮；completed、swapped 与 off 状态显示“查看详情”按钮。非法的 status 回退为 upcoming。可通过 requestChangeText、swapText、handoffText、checkInText 与 detailText 自定义按钮文案。

expose 的 swap 与 requestChange 仅在 upcoming 状态且未禁用时分别触发 onSwap 与 onRequestChange，其他情况下调用不会触发事件。

## 隐藏按钮与禁用

```vue
<template>
  <see-shift-card title="早班" shift-code="SH20261229001" status="upcoming" :is-show-actions="false" />
  <see-shift-card title="早班" shift-code="SH20261229001" status="upcoming" is-disabled />
</template>
```

isShowActions 为 false 时不显示操作按钮区域。isDisabled 为 true 时操作按钮置灰且点击不触发事件，点击卡片也不触发 onClick，复制按钮不显示。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | `string` | `''` | 班次名称/标题 |
| `shiftCode` | `string` | `''` | 班次编号；为空时不显示 |
| `date` | `string` | `''` | 日期文案；与 weekday 都为空时不显示日期行 |
| `weekday` | `string` | `''` | 星期文案；与 date 以空格拼接显示 |
| `startTime` | `string` | `''` | 开始时间文案；为空时显示 - |
| `endTime` | `string` | `''` | 结束时间文案；为空时显示 - |
| `duration` | `string` | `''` | 班次时长文案（如 8 小时） |
| `location` | `string` | `''` | 地点/岗位；为空时不显示 |
| `assignee` | `string` | `''` | 值班人；为空时不显示 |
| `note` | `string` | `''` | 交接备注；为空时不显示，最多显示 2 行 |
| `status` | `'upcoming' \| 'onDuty' \| 'completed' \| 'swapped' \| 'off'` | `'upcoming'` | 状态；非法值回退为 upcoming |
| `swapText` | `string` | `''` | 自定义换班按钮文案；为空时使用内置文案 |
| `requestChangeText` | `string` | `''` | 自定义申请调整按钮文案；为空时使用内置文案 |
| `checkInText` | `string` | `''` | 自定义签到按钮文案；为空时使用内置文案 |
| `handoffText` | `string` | `''` | 自定义交接按钮文案；为空时使用内置文案 |
| `detailText` | `string` | `''` | 自定义查看详情按钮文案；为空时使用内置文案 |
| `copyText` | `string` | `''` | 自定义复制按钮文案；为空时使用内置文案 |
| `isCopyable` | `boolean` | `true` | 是否显示复制班次编号按钮 |
| `isShowActions` | `boolean` | `true` | 是否显示操作按钮（待上班为申请调整与换班，值班中为交接与签到，已完成/已换班/休息为查看详情） |
| `isDisabled` | `boolean` | `false` | 是否禁用点击、复制与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由“排班”、班次名称、班次编号、日期与星期、状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onSwap` | `status: ShiftCardStatus` | 待上班时点击换班按钮（不会触发 onClick；禁用时不触发） |
| `onRequestChange` | `status: ShiftCardStatus` | 待上班时点击申请调整按钮（不会触发 onClick；禁用时不触发） |
| `onCheckIn` | `status: ShiftCardStatus` | 值班中时点击签到按钮（不会触发 onClick；禁用时不触发） |
| `onHandoff` | `status: ShiftCardStatus` | 值班中时点击交接按钮（不会触发 onClick；禁用时不触发） |
| `onDetail` | `status: ShiftCardStatus` | 已完成、已换班或休息时点击查看详情按钮（不会触发 onClick；禁用时不触发） |
| `onCopy` | `shiftCode: string` | 复制班次编号成功后触发（不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `ShiftCardStatus` | 当前状态（非法值回退为 upcoming） |
| `swap` | `() => void` | 换班（仅 upcoming 状态且未禁用时触发 onSwap） |
| `requestChange` | `() => void` | 申请调整（仅 upcoming 状态且未禁用时触发 onRequestChange） |
| `checkIn` | `() => void` | 签到（仅 onDuty 状态且未禁用时触发 onCheckIn） |
| `handoff` | `() => void` | 交接（仅 onDuty 状态且未禁用时触发 onHandoff） |
| `copy` | `() => void` | 复制班次编号（禁用或不可复制时不执行） |
