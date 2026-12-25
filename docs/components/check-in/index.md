---
layout: doc
outline: deep
title: CheckIn 签到
titleTemplate: SeeYouUI - CheckIn 签到
description: SeeYouUI 组件库 seeCheckIn 签到组件
iframeSrc: /pages/seeCheckIn/index
---

# CheckIn 签到

每日签到卡片：展示连续签到天数、每日签到状态与奖励，支持签到按钮、今日已签到状态、日期点击与底部提示，常用于会员中心与积分任务。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-check-in :streak="2" :days="days" tip="连续签到 7 天可领取额外奖励" @onCheckIn="onCheckIn" @onDayClick="onDayClick" />
</template>

<script setup>
import { ref } from 'vue'

const days = ref([
  { label: '周一', isChecked: true },
  { label: '周二', isChecked: true },
  { label: '周三', isToday: true, reward: '+3' },
  { label: '周四', reward: '+4' },
  { label: '周五', reward: '+5' },
  { label: '周六', reward: '+6' },
  { label: '周日', reward: '+7' }
])

const onCheckIn = () => console.log('check in')
const onDayClick = (index) => console.log(index)
<\/script>
```

已签到的日期显示 ✓，未签到的日期显示 reward 奖励文案；日期项未设置 label 时显示“第 n 天”。点击签到按钮触发 onCheckIn，点击日期触发 onDayClick 并返回日期下标。

## 今日已签到

```vue
<template>
  <see-check-in :streak="3" :days="days" is-checked-today />
</template>
```

设置 is-checked-today 后按钮显示“已签到”并置灰，再次点击不会触发 onCheckIn。

## 键盘与无障碍

签到按钮和日期项都可以聚焦。签到按钮在未禁用且今天尚未签到时 `tabindex` 为 `0`；`isDisabled` 或 `isCheckedToday` 为 `true` 时 `tabindex` 为 `-1`，并带有 `aria-disabled="true"`。日期项在未禁用时 `tabindex` 为 `0`；`isDisabled` 为 `true` 时 `tabindex` 为 `-1`，并带有 `aria-disabled="true"`。日期项的无障碍标签是该日期的展示文案。

H5 下，在签到按钮或日期项上按 Enter 或 Space 会按点击处理：签到按钮触发 `onCheckIn`，日期项触发 `onDayClick`。Space 不会滚动页面，按键重复（`repeat`）会被忽略。禁用或今日已签到时，签到按钮不会触发 `onCheckIn`；禁用时，日期项不会触发 `onDayClick`。

## 日期列表

`days` 不是数组时按空列表处理，不显示日期行。`days` 中为 `null` 或不是对象的条目会被忽略，不会渲染。过滤之后，默认日期文案“第 n 天”和 `onDayClick` 的下标都按剩余条目重新从 0 开始计算。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | `string` | `''` | 标题；为空时使用内置文案 |
| `streak` | `number` | `0` | 连续签到天数。先向下取整；结果不大于 0，或无法转成有限数字时按 0 处理 |
| `days` | `CheckInDay[]` | `[]` | 每日签到列表，见下方 CheckInDay |
| `isCheckedToday` | `boolean` | `false` | 今天是否已签到 |
| `buttonText` | `string` | `''` | 签到按钮文案；为空时使用内置文案 |
| `checkedText` | `string` | `''` | 已签到按钮文案；为空时使用内置文案 |
| `tip` | `string` | `''` | 底部提示文案 |
| `isDisabled` | `boolean` | `false` | 是否禁用签到按钮与日期点击 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由标题、连续签到文案与按钮文案以空格拼接 |

### CheckInDay

| 属性 | 类型 | 说明 |
|------|------|------|
| `label` | `string` | 日期文案；为空时显示“第 n 天” |
| `isChecked` | `boolean` | 是否已签到 |
| `isToday` | `boolean` | 是否今天（高亮显示） |
| `reward` | `string` | 未签到时显示的奖励文案（如 +5） |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onCheckIn` | - | 点击签到按钮（已签到或禁用时不触发） |
| `onDayClick` | `(index: number)` | 点击日期项，返回日期下标（禁用时不触发） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `streak` | `number` | 连续签到天数（向下取整；结果不大于 0 或非有限数字时为 0） |
| `checkedCount` | `number` | 已签到的天数 |
| `buttonLabel` | `string` | 当前按钮文案 |
