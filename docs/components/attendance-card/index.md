---
layout: doc
outline: deep
title: AttendanceCard 考勤卡片
titleTemplate: SeeYouUI - AttendanceCard 考勤卡片
description: SeeYouUI 组件库 seeAttendanceCard 考勤卡片组件
iframeSrc: /pages/seeAttendanceCard/index
---

# AttendanceCard 考勤卡片

考勤卡片：展示日期/班次标题、地点/Wi-Fi 标签、上班与下班打卡时间、工作时长与备注，支持待打卡/正常/迟到/早退/缺勤/请假状态；待打卡时未上班打卡显示上班打卡按钮、已上班打卡显示下班打卡按钮，迟到/早退/缺勤显示补卡与申诉按钮，正常与请假显示查看详情按钮，常用于企业 HR 考勤打卡、排班记录与异常考勤处理。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-attendance-card
    title="12-25 周五 · 早班 09:00-18:00"
    location="总部大楼 · Wi-Fi Office-5G"
    :clock-in-time="clockInTime"
    status="pending"
    @onClockIn="onClockIn"
    @onClockOut="onClockOut"
    @onClick="onClick"
  />
</template>

<script setup>
import { ref } from 'vue'

const clockInTime = ref('')
const onClockIn = () => {
  clockInTime.value = '08:56'
}
const onClockOut = () => console.log('clock out')
const onClick = () => console.log('click')
</script>
```

location 为空时不显示地点行；clockInTime 或 clockOutTime 为空时对应位置显示“-”；note 为空时不显示备注，备注最多显示 2 行，超出部分省略。

待打卡（pending）且 clockInTime 为空时显示“上班打卡”按钮，点击触发 onClockIn；待打卡且 clockInTime 不为空时显示“下班打卡”按钮，点击触发 onClockOut。迟到、早退与缺勤状态显示“补卡”与“申诉”按钮，点击分别触发 onSupplement 与 onAppeal，参数为当前状态；正常与请假状态显示“查看详情”按钮，点击触发 onDetail，参数为当前状态。这些按钮的点击都不会触发 onClick；点击卡片其他区域触发 onClick。

## 异常考勤

```vue
<template>
  <see-attendance-card
    title="12-24 周四 · 早班"
    location="总部大楼"
    clock-in-time="09:26"
    clock-out-time="18:05"
    duration="8 小时 39 分"
    note="地铁故障导致迟到"
    status="late"
    @onSupplement="onSupplement"
    @onAppeal="onAppeal"
  />
</template>

<script setup>
const onSupplement = (status) => console.log('supplement', status)
const onAppeal = (status) => console.log('appeal', status)
</script>
```

late 状态下上班打卡时间以警示色显示，early 状态下下班打卡时间以警示色显示。

## 状态

```vue
<template>
  <see-attendance-card title="12-21 周一 · 早班" clock-in-time="08:52" clock-out-time="18:10" duration="9 小时 18 分" status="normal" @onDetail="onDetail" />
  <see-attendance-card title="12-23 周三 · 早班" clock-in-time="08:50" clock-out-time="17:10" status="early" @onSupplement="onSupplement" />
  <see-attendance-card title="12-22 周二 · 早班" note="未打卡且未请假" status="absent" @onAppeal="onAppeal" />
  <see-attendance-card title="12-18 周五 · 早班" note="年假" status="leave" @onDetail="onDetail" />
</template>

<script setup>
const onDetail = (status) => console.log('detail', status)
const onSupplement = (status) => console.log('supplement', status)
const onAppeal = (status) => console.log('appeal', status)
</script>
```

状态标签按状态显示：pending 为“待打卡”，normal 为“正常”，late 为“迟到”，early 为“早退”，absent 为“缺勤”，leave 为“请假”。pending 状态显示上班打卡或下班打卡按钮；late、early 与 absent 状态显示“补卡”与“申诉”按钮；normal 与 leave 状态显示“查看详情”按钮。非法的 status 回退为 pending。可通过 clockInText、clockOutText、supplementText、appealText 与 detailText 自定义按钮文案。

expose 的 clockIn 仅在 pending 状态、clockInTime 为空且未禁用时触发 onClockIn；clockOut 仅在 pending 状态、clockInTime 不为空且未禁用时触发 onClockOut；supplement 与 appeal 仅在 late、early 或 absent 状态且未禁用时分别触发 onSupplement 与 onAppeal，其他情况下调用不会触发事件。

## 隐藏按钮与禁用

```vue
<template>
  <see-attendance-card title="12-25 周五 · 早班" status="pending" :is-show-actions="false" />
  <see-attendance-card title="12-26 周六 · 加班班次" location="总部大楼" status="pending" is-disabled />
</template>
```

isShowActions 为 false 时不显示操作按钮区域。isDisabled 为 true 时操作按钮置灰且点击不触发事件，点击卡片也不触发 onClick。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | `string` | `''` | 日期/班次标题（如 12-25 周五 · 早班） |
| `location` | `string` | `''` | 地点/Wi-Fi 标签；为空时不显示 |
| `clockInTime` | `string` | `''` | 上班打卡时间；为空时显示 -；待打卡且为空时显示上班打卡按钮，否则显示下班打卡按钮 |
| `clockOutTime` | `string` | `''` | 下班打卡时间；为空时显示 - |
| `duration` | `string` | `''` | 工作时长文案（如 8 小时 30 分） |
| `note` | `string` | `''` | 备注；为空时不显示；最多显示 2 行，超出省略 |
| `status` | `'pending' \| 'normal' \| 'late' \| 'early' \| 'absent' \| 'leave'` | `'pending'` | 状态；非法值回退为 pending |
| `clockInText` | `string` | `''` | 自定义上班打卡按钮文案；为空时使用内置文案 |
| `clockOutText` | `string` | `''` | 自定义下班打卡按钮文案；为空时使用内置文案 |
| `supplementText` | `string` | `''` | 自定义补卡按钮文案；为空时使用内置文案 |
| `appealText` | `string` | `''` | 自定义申诉按钮文案；为空时使用内置文案 |
| `detailText` | `string` | `''` | 自定义查看详情按钮文案；为空时使用内置文案 |
| `isShowActions` | `boolean` | `true` | 是否显示操作按钮（待打卡为上班/下班打卡，迟到/早退/缺勤为补卡与申诉，正常与请假为查看详情） |
| `isDisabled` | `boolean` | `false` | 是否禁用点击与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由“考勤”、日期/班次标题与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onClockIn` | - | 待打卡且未上班打卡时点击上班打卡按钮（不会触发 onClick；禁用时不触发） |
| `onClockOut` | - | 待打卡且已上班打卡时点击下班打卡按钮（不会触发 onClick；禁用时不触发） |
| `onSupplement` | `status: AttendanceCardStatus` | 迟到、早退或缺勤时点击补卡按钮（不会触发 onClick；禁用时不触发） |
| `onAppeal` | `status: AttendanceCardStatus` | 迟到、早退或缺勤时点击申诉按钮（不会触发 onClick；禁用时不触发） |
| `onDetail` | `status: AttendanceCardStatus` | 正常或请假时点击查看详情按钮（不会触发 onClick；禁用时不触发） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `AttendanceCardStatus` | 当前状态（非法值回退为 pending） |
| `clockIn` | `() => void` | 上班打卡（仅 pending 状态、未上班打卡且未禁用时触发 onClockIn） |
| `clockOut` | `() => void` | 下班打卡（仅 pending 状态、已上班打卡且未禁用时触发 onClockOut） |
| `supplement` | `() => void` | 补卡（仅 late/early/absent 状态且未禁用时触发 onSupplement） |
| `appeal` | `() => void` | 申诉（仅 late/early/absent 状态且未禁用时触发 onAppeal） |
