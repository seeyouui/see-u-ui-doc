---
layout: doc
outline: deep
title: ExamCard 考试卡片
titleTemplate: SeeYouUI - ExamCard 考试卡片
description: SeeYouUI 组件库 seeExamCard 考试卡片组件
iframeSrc: /pages/seeExamCard/index
---

# ExamCard 考试卡片

考试卡片：展示考试标题、考试编号（可复制）、科目/分类、开始/结束时间与时长、题目数量、得分与及格分，支持未开始/进行中/阅卷中/已通过/未通过/缺考状态；进行中显示进入考试按钮，未开始显示查看详情与提醒按钮，已通过显示查看报告按钮，未通过显示查看报告与重新考试按钮，缺考显示查看详情与重新考试按钮，阅卷中显示查看详情按钮，常用于在线考试、职业资格认证与课程测评列表。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-exam-card
    title="前端开发工程师认证"
    subject="前端开发"
    exam-code="EX20261226001"
    start-time="2026-12-26 09:00"
    end-time="2026-12-26 11:00"
    :duration="120"
    :question-count="100"
    :pass-score="60"
    status="upcoming"
    @onRemind="onRemind"
    @onDetail="onDetail"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onRemind = (status) => console.log('remind', status)
const onDetail = (status) => console.log('detail', status)
const onCopy = (code) => console.log('copy', code)
const onClick = () => console.log('click')
</script>
```

subject 为空时不显示科目；examCode 为空时不显示考试编号与复制按钮；startTime 与 endTime 都为空时不显示时间行；duration 与 questionCount 都为空（或无效）时不显示时长与题目数量行；score 与 passScore 都为空（或无效）时不显示得分行。

duration 与 questionCount 支持数字或字符串：非负有限数字或数字字符串向下取整，时长显示为“N 分钟”（英文为“N min”），题目数量显示为“N 题”（英文为“N questions”），非数字字符串原样显示，为空、负数或非有限数字时不显示。

score 与 passScore 支持数字或字符串：非负有限数字或数字字符串原样显示数值，非数字字符串原样显示，为空、负数或非有限数字时不显示。

进行中时，点击进入考试按钮触发 onEnter；未开始时，点击查看详情按钮触发 onDetail，点击提醒按钮触发 onRemind；已通过时，点击查看报告按钮触发 onReport；未通过时，点击查看报告按钮触发 onReport，点击重新考试按钮触发 onRetake；缺考时，点击查看详情按钮触发 onDetail，点击重新考试按钮触发 onRetake；阅卷中时，点击查看详情按钮触发 onDetail。这些事件的参数都为当前状态，按钮的点击都不会触发 onClick；点击卡片其他区域触发 onClick。

## 复制考试编号

点击复制按钮通过 `uni.setClipboardData` 复制考试编号，复制成功后触发 onCopy，参数为考试编号；复制按钮的点击不会触发 onClick。isCopyable 为 false 时不显示复制按钮，可通过 copyText 自定义复制按钮文案。isDisabled 为 true 时不显示复制按钮，调用 expose 的 copy 也不会复制。

## 状态

```vue
<template>
  <see-exam-card title="Java 程序设计期末考试" exam-code="EX20261225003" status="ongoing" @onEnter="onEnter" />
  <see-exam-card title="大学英语四级模拟考试" exam-code="EX20261224006" status="grading" @onDetail="onDetail" />
  <see-exam-card title="安全生产知识考核" exam-code="EX20261220002" :score="88" :pass-score="60" status="passed" @onReport="onReport" />
  <see-exam-card title="会计从业资格考试" exam-code="EX20261218009" :score="52.5" :pass-score="60" status="failed" @onReport="onReport" @onRetake="onRetake" />
  <see-exam-card title="项目管理师认证" exam-code="EX20261215004" status="missed" @onDetail="onDetail" @onRetake="onRetake" />
</template>

<script setup>
const onEnter = (status) => console.log('enter', status)
const onDetail = (status) => console.log('detail', status)
const onReport = (status) => console.log('report', status)
const onRetake = (status) => console.log('retake', status)
</script>
```

状态标签按状态显示：upcoming 为“未开始”，ongoing 为“进行中”，grading 为“阅卷中”，passed 为“已通过”，failed 为“未通过”，missed 为“缺考”。ongoing 状态显示“进入考试”按钮；upcoming 状态显示“查看详情”与“提醒我”按钮；passed 状态显示“查看报告”按钮；failed 状态显示“查看报告”与“重新考试”按钮；missed 状态显示“查看详情”与“重新考试”按钮；grading 状态显示“查看详情”按钮。非法的 status 回退为 upcoming。可通过 enterText、remindText、reportText、retakeText 与 detailText 自定义按钮文案。

expose 的 enter 仅在 ongoing 状态且未禁用时触发 onEnter；expose 的 remind 仅在 upcoming 状态且未禁用时触发 onRemind；expose 的 report 仅在 passed 或 failed 状态且未禁用时触发 onReport；expose 的 retake 仅在 failed 或 missed 状态且未禁用时触发 onRetake；expose 的 detail 仅在 upcoming、missed 或 grading 状态且未禁用时触发 onDetail，其他情况下调用不会触发事件。

## 隐藏按钮与禁用

```vue
<template>
  <see-exam-card title="前端开发工程师认证" exam-code="EX20261226001" status="upcoming" :is-show-actions="false" />
  <see-exam-card title="前端开发工程师认证" exam-code="EX20261226001" status="ongoing" is-disabled />
</template>
```

isShowActions 为 false 时不显示操作按钮区域。isDisabled 为 true 时操作按钮置灰且点击不触发事件，点击卡片也不触发 onClick，复制按钮不显示。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | `string` | `''` | 考试标题 |
| `subject` | `string` | `''` | 科目 / 分类；为空时不显示 |
| `examCode` | `string` | `''` | 考试编号；为空时不显示 |
| `startTime` | `string` | `''` | 开始时间文案；与结束时间为空时不显示该行 |
| `endTime` | `string` | `''` | 结束时间文案；与开始时间为空时不显示该行 |
| `duration` | `number \| string` | `''` | 考试时长；非负有限数字或数字字符串向下取整并显示为“N 分钟”，非数字字符串原样显示，为空、负数或非有限数字不显示 |
| `questionCount` | `number \| string` | `''` | 题目数量；非负有限数字或数字字符串向下取整并显示为“N 题”，非数字字符串原样显示，为空、负数或非有限数字不显示 |
| `score` | `number \| string` | `''` | 得分；非负有限数字或数字字符串原样显示数值，非数字字符串原样显示，为空、负数或非有限数字不显示 |
| `passScore` | `number \| string` | `''` | 及格分；非负有限数字或数字字符串原样显示数值，非数字字符串原样显示，为空、负数或非有限数字不显示 |
| `status` | `'upcoming' \| 'ongoing' \| 'grading' \| 'passed' \| 'failed' \| 'missed'` | `'upcoming'` | 状态；非法值回退为 upcoming |
| `enterText` | `string` | `''` | 自定义进入考试按钮文案；为空时使用内置文案 |
| `remindText` | `string` | `''` | 自定义提醒按钮文案；为空时使用内置文案 |
| `reportText` | `string` | `''` | 自定义查看报告按钮文案；为空时使用内置文案 |
| `retakeText` | `string` | `''` | 自定义重新考试按钮文案；为空时使用内置文案 |
| `detailText` | `string` | `''` | 自定义查看详情按钮文案；为空时使用内置文案 |
| `copyText` | `string` | `''` | 自定义复制按钮文案；为空时使用内置文案 |
| `isCopyable` | `boolean` | `true` | 是否显示复制考试编号按钮 |
| `isShowActions` | `boolean` | `true` | 是否显示操作按钮（进行中为进入考试，未开始为查看详情与提醒，已通过为查看报告，未通过为查看报告与重新考试，缺考为查看详情与重新考试，阅卷中为查看详情） |
| `isDisabled` | `boolean` | `false` | 是否禁用点击、复制与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由“考试”、标题、考试编号与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onEnter` | `status: ExamCardStatus` | 进行中时点击进入考试按钮（不会触发 onClick；禁用时不触发） |
| `onRemind` | `status: ExamCardStatus` | 未开始时点击提醒按钮（不会触发 onClick；禁用时不触发） |
| `onReport` | `status: ExamCardStatus` | 已通过或未通过时点击查看报告按钮（不会触发 onClick；禁用时不触发） |
| `onRetake` | `status: ExamCardStatus` | 未通过或缺考时点击重新考试按钮（不会触发 onClick；禁用时不触发） |
| `onDetail` | `status: ExamCardStatus` | 未开始、缺考或阅卷中时点击查看详情按钮（不会触发 onClick；禁用时不触发） |
| `onCopy` | `examCode: string` | 复制考试编号成功后触发（不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `ExamCardStatus` | 当前状态（非法值回退为 upcoming） |
| `enter` | `() => void` | 进入考试（仅 ongoing 状态且未禁用时触发 onEnter） |
| `remind` | `() => void` | 提醒（仅 upcoming 状态且未禁用时触发 onRemind） |
| `report` | `() => void` | 查看报告（仅 passed 或 failed 状态且未禁用时触发 onReport） |
| `retake` | `() => void` | 重新考试（仅 failed 或 missed 状态且未禁用时触发 onRetake） |
| `detail` | `() => void` | 查看详情（仅 upcoming、missed 或 grading 状态且未禁用时触发 onDetail） |
| `copy` | `() => void` | 复制考试编号（禁用或不可复制时不执行） |
