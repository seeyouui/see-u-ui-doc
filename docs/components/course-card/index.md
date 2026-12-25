---
layout: doc
outline: deep
title: CourseCard 课程卡片
titleTemplate: SeeYouUI - CourseCard 课程卡片
description: SeeYouUI 组件库 seeCourseCard 课程卡片组件
iframeSrc: /pages/seeCourseCard/index
---

# CourseCard 课程卡片

课程卡片：展示课程标题、课程编号（可复制）、讲师、分类/标签、课程安排/下次上课时间、已完成/总课时与学习进度百分比条，支持未开始/学习中/已完成/已过期状态；未开始显示开始学习按钮，学习中显示继续学习按钮，已完成显示复习与查看证书按钮，已过期显示查看详情与续费按钮，常用于在线教育、企业培训与学习中心的我的课程列表。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-course-card
    title="Vue 3 从入门到实战"
    course-code="CRS-2026-001"
    instructor="张老师"
    category="前端开发"
    schedule="下次上课 12-28 19:30"
    :completed-lessons="6"
    :total-lessons="24"
    status="learning"
    @onContinue="onContinue"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onContinue = (status) => console.log('continue', status)
const onCopy = (code) => console.log('copy', code)
const onClick = () => console.log('click')
</script>
```

courseCode 为空时不显示课程编号与复制按钮；instructor 与 category 都为空时不显示该行；schedule 为空时不显示课程安排。

学习进度按“已完成课时 / 总课时”计算百分比并四舍五入为整数。completedLessons 与 totalLessons 支持数字或数字字符串；completedLessons 为负数、非法或为空时按 0 计算，超过总课时时按总课时计算；totalLessons 为空、非法、非有限或不大于 0 时不显示学习进度。isShowProgress 为 false 时不显示学习进度。

未开始时，点击开始学习按钮触发 onStart；学习中时，点击继续学习按钮触发 onContinue；已完成时，点击复习按钮触发 onReview，点击查看证书按钮触发 onCertificate；已过期时，点击查看详情按钮触发 onDetail，点击续费按钮触发 onRenew。这些事件的参数都为当前状态，按钮的点击都不会触发 onClick；点击卡片其他区域触发 onClick。

## 复制课程编号

点击复制按钮通过 `uni.setClipboardData` 复制课程编号，复制成功后触发 onCopy，参数为课程编号；复制按钮的点击不会触发 onClick。isCopyable 为 false 时不显示复制按钮，可通过 copyText 自定义复制按钮文案。isDisabled 为 true 时不显示复制按钮，调用 expose 的 copy 也不会复制。

## 状态

```vue
<template>
  <see-course-card title="uni-app 跨端开发实战" course-code="CRS-2026-002" instructor="李老师" :completed-lessons="0" :total-lessons="16" status="notStarted" @onStart="onStart" />
  <see-course-card title="TypeScript 进阶" course-code="CRS-2026-003" instructor="王老师" :completed-lessons="18" :total-lessons="18" status="completed" @onReview="onReview" @onCertificate="onCertificate" />
  <see-course-card title="Node.js 服务端开发" course-code="CRS-2026-004" instructor="赵老师" :completed-lessons="5" :total-lessons="20" status="expired" @onDetail="onDetail" @onRenew="onRenew" />
</template>

<script setup>
const onStart = (status) => console.log('start', status)
const onReview = (status) => console.log('review', status)
const onCertificate = (status) => console.log('certificate', status)
const onDetail = (status) => console.log('detail', status)
const onRenew = (status) => console.log('renew', status)
</script>
```

状态标签按状态显示：notStarted 为“未开始”，learning 为“学习中”，completed 为“已完成”，expired 为“已过期”。notStarted 状态显示“开始学习”按钮；learning 状态显示“继续学习”按钮；completed 状态显示“复习”与“查看证书”按钮；expired 状态显示“查看详情”与“续费”按钮。非法的 status 回退为 notStarted。可通过 startText、continueText、reviewText、certificateText、detailText 与 renewText 自定义按钮文案。

expose 的 start 仅在 notStarted 状态且未禁用时触发 onStart；expose 的 continue 仅在 learning 状态且未禁用时触发 onContinue；expose 的 review 与 certificate 仅在 completed 状态且未禁用时分别触发 onReview 与 onCertificate；expose 的 renew 仅在 expired 状态且未禁用时触发 onRenew，其他情况下调用不会触发事件。

## 隐藏按钮与禁用

```vue
<template>
  <see-course-card title="Vue 3 从入门到实战" course-code="CRS-2026-005" :completed-lessons="6" :total-lessons="24" status="learning" :is-show-actions="false" />
  <see-course-card title="Vue 3 从入门到实战" course-code="CRS-2026-005" :completed-lessons="6" :total-lessons="24" status="learning" is-disabled />
</template>
```

isShowActions 为 false 时不显示操作按钮区域。isDisabled 为 true 时操作按钮置灰且点击不触发事件，点击卡片也不触发 onClick，复制按钮不显示。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | `string` | `''` | 课程标题 |
| `courseCode` | `string` | `''` | 课程编号；为空时不显示 |
| `instructor` | `string` | `''` | 讲师；为空时不显示 |
| `category` | `string` | `''` | 分类 / 标签；为空时不显示 |
| `schedule` | `string` | `''` | 课程安排 / 下次上课时间文案；为空时不显示 |
| `completedLessons` | `number \| string` | `0` | 已完成课时数；负数、非法或为空时按 0 计算，超过总课时时按总课时计算 |
| `totalLessons` | `number \| string` | `''` | 总课时数；为空、非法、非有限或不大于 0 时不显示学习进度 |
| `status` | `'notStarted' \| 'learning' \| 'completed' \| 'expired'` | `'notStarted'` | 状态；非法值回退为 notStarted |
| `startText` | `string` | `''` | 自定义开始学习按钮文案；为空时使用内置文案 |
| `continueText` | `string` | `''` | 自定义继续学习按钮文案；为空时使用内置文案 |
| `reviewText` | `string` | `''` | 自定义复习按钮文案；为空时使用内置文案 |
| `certificateText` | `string` | `''` | 自定义查看证书按钮文案；为空时使用内置文案 |
| `renewText` | `string` | `''` | 自定义续费按钮文案；为空时使用内置文案 |
| `detailText` | `string` | `''` | 自定义查看详情按钮文案；为空时使用内置文案 |
| `copyText` | `string` | `''` | 自定义复制按钮文案；为空时使用内置文案 |
| `isCopyable` | `boolean` | `true` | 是否显示复制课程编号按钮 |
| `isShowProgress` | `boolean` | `true` | 是否显示学习进度（已完成/总课时与进度百分比条） |
| `isShowActions` | `boolean` | `true` | 是否显示操作按钮（未开始为开始学习，学习中为继续学习，已完成为复习与查看证书，已过期为查看详情与续费） |
| `isDisabled` | `boolean` | `false` | 是否禁用点击、复制与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由“课程”、课程标题、课程编号与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onStart` | `status: CourseCardStatus` | 未开始时点击开始学习按钮（不会触发 onClick；禁用时不触发） |
| `onContinue` | `status: CourseCardStatus` | 学习中时点击继续学习按钮（不会触发 onClick；禁用时不触发） |
| `onReview` | `status: CourseCardStatus` | 已完成时点击复习按钮（不会触发 onClick；禁用时不触发） |
| `onCertificate` | `status: CourseCardStatus` | 已完成时点击查看证书按钮（不会触发 onClick；禁用时不触发） |
| `onRenew` | `status: CourseCardStatus` | 已过期时点击续费按钮（不会触发 onClick；禁用时不触发） |
| `onDetail` | `status: CourseCardStatus` | 已过期时点击查看详情按钮（不会触发 onClick；禁用时不触发） |
| `onCopy` | `courseCode: string` | 复制课程编号成功后触发（不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `CourseCardStatus` | 当前状态（非法值回退为 notStarted） |
| `progress` | `number` | 学习进度百分比（0-100 的整数；无有效总课时时为 0） |
| `start` | `() => void` | 开始学习（仅 notStarted 状态且未禁用时触发 onStart） |
| `continue` | `() => void` | 继续学习（仅 learning 状态且未禁用时触发 onContinue） |
| `review` | `() => void` | 复习（仅 completed 状态且未禁用时触发 onReview） |
| `certificate` | `() => void` | 查看证书（仅 completed 状态且未禁用时触发 onCertificate） |
| `renew` | `() => void` | 续费（仅 expired 状态且未禁用时触发 onRenew） |
| `copy` | `() => void` | 复制课程编号（禁用或不可复制时不执行） |
