---
layout: doc
outline: deep
title: MeetingCard 会议卡片
titleTemplate: SeeYouUI - MeetingCard 会议卡片
description: SeeYouUI 组件库 seeMeetingCard 会议卡片组件
iframeSrc: /pages/seeMeetingCard/index
---

# MeetingCard 会议卡片

会议卡片：展示会议标题、会议号（可复制）、组织者、开始/结束时间与会议时长、会议室/地点（或线上会议标记）、参会人数，支持未开始/进行中/已结束/已取消状态；未开始时显示取消与加入/签到按钮，进行中显示加入/签到按钮，已结束与已取消显示查看详情按钮，常用于企业 OA 会议列表、会议室预订与线上会议入口。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-meeting-card
    title="产品周会"
    meeting-no="812 3456 7890"
    organizer="张三"
    start-time="12-28 10:00"
    end-time="12-28 11:00"
    duration="1 小时"
    location="3F 会议室 A"
    :attendee-count="8"
    status="upcoming"
    @onJoin="onJoin"
    @onCancel="onCancel"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onJoin = (status) => console.log('join', status)
const onCancel = () => console.log('cancel')
const onCopy = (no) => console.log('copy', no)
const onClick = () => console.log('click')
</script>
```

meetingNo 为空时不显示会议号与复制按钮；organizer 为空时不显示组织者；startTime、endTime 与 duration 都为空时不显示时间区，其中 startTime 或 endTime 为空时对应位置显示“-”。location 为空且不是线上会议时不显示地点行。attendeeCount 为数字时会向下取整并追加单位（中文“人”，英文“people”），为字符串时原样显示；为空、负数或 NaN、Infinity 等非有限数字时不显示参会人数。

未开始时点击取消按钮触发 onCancel，点击加入/签到按钮触发 onJoin，参数为当前状态；进行中点击加入/签到按钮触发 onJoin；已结束与已取消点击查看详情按钮触发 onDetail，参数为当前状态。这些按钮的点击都不会触发 onClick；点击卡片其他区域触发 onClick。

## 复制会议号

点击复制按钮通过 `uni.setClipboardData` 复制会议号，复制成功后触发 onCopy，参数为会议号；复制按钮的点击不会触发 onClick。isCopyable 为 false 时不显示复制按钮，可通过 copyText 自定义复制按钮文案。isDisabled 为 true 时不显示复制按钮，调用 expose 的 copy 也不会复制。

## 线上会议

```vue
<template>
  <see-meeting-card
    title="季度复盘"
    meeting-no="556 1234 0001"
    organizer="李四"
    start-time="12-25 14:00"
    end-time="12-25 15:30"
    duration="1.5 小时"
    is-online
    :attendee-count="24"
    status="ongoing"
    @onJoin="onJoin"
  />
</template>

<script setup>
const onJoin = (status) => console.log('join', status)
</script>
```

isOnline 为 true 时，location 为空则地点行显示“线上会议”，location 不为空则在地点前显示“线上会议”标记。加入/签到按钮的默认文案在线上会议为“加入会议”，线下会议为“签到”；可通过 joinText 自定义。

## 状态

```vue
<template>
  <see-meeting-card title="产品周会" meeting-no="812 3456 7890" organizer="张三" duration="1 小时" status="upcoming" @onCancel="onCancel" />
  <see-meeting-card title="设计评审" meeting-no="700 2222 3333" organizer="王五" duration="1 小时" status="ended" @onDetail="onDetail" />
  <see-meeting-card title="客户沟通会" meeting-no="700 4444 5555" organizer="赵六" duration="30 分钟" is-online status="canceled" @onDetail="onDetail" />
</template>

<script setup>
const onCancel = () => console.log('cancel')
const onDetail = (status) => console.log('detail', status)
</script>
```

状态标签按状态显示：upcoming 为“未开始”，ongoing 为“进行中”，ended 为“已结束”，canceled 为“已取消”。upcoming 状态显示“取消会议”与加入/签到按钮；ongoing 状态只显示加入/签到按钮；ended 与 canceled 状态显示“查看详情”按钮。非法的 status 回退为 upcoming。可通过 joinText、cancelText 与 detailText 自定义按钮文案。

expose 的 join 仅在 upcoming 或 ongoing 状态且未禁用时触发 onJoin；expose 的 cancel 仅在 upcoming 状态且未禁用时触发 onCancel，其他情况下调用不会触发事件。

## 隐藏按钮与禁用

```vue
<template>
  <see-meeting-card title="产品周会" meeting-no="812 3456 7890" duration="1 小时" status="upcoming" :is-show-actions="false" />
  <see-meeting-card title="年终总结会" meeting-no="900 1111 2222" organizer="张三" duration="3 小时" location="1F 报告厅" status="upcoming" is-disabled />
</template>
```

isShowActions 为 false 时不显示操作按钮区域。isDisabled 为 true 时操作按钮置灰且点击不触发事件，点击卡片也不触发 onClick，复制按钮不显示。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | `string` | `''` | 会议标题 |
| `meetingNo` | `string` | `''` | 会议号/会议 ID；为空时不显示 |
| `organizer` | `string` | `''` | 组织者；为空时不显示 |
| `startTime` | `string` | `''` | 开始时间文案；为空时显示 - |
| `endTime` | `string` | `''` | 结束时间文案；为空时显示 - |
| `duration` | `string` | `''` | 会议时长文案（如 1 小时、30 分钟） |
| `location` | `string` | `''` | 会议室/地点；线上会议且为空时显示“线上会议”，线下且为空时不显示地点行 |
| `isOnline` | `boolean` | `false` | 是否为线上会议；显示“线上会议”标记，加入按钮默认文案为“加入会议”，线下为“签到” |
| `attendeeCount` | `number \| string` | `''` | 参会人数；数字会追加单位，字符串原样显示；为空、负数或非有限数字时不显示 |
| `status` | `'upcoming' \| 'ongoing' \| 'ended' \| 'canceled'` | `'upcoming'` | 状态；非法值回退为 upcoming |
| `joinText` | `string` | `''` | 自定义加入/签到按钮文案；为空时线上使用“加入会议”，线下使用“签到” |
| `cancelText` | `string` | `''` | 自定义取消按钮文案；为空时使用内置文案 |
| `detailText` | `string` | `''` | 自定义查看详情按钮文案；为空时使用内置文案 |
| `copyText` | `string` | `''` | 自定义复制按钮文案；为空时使用内置文案 |
| `isCopyable` | `boolean` | `true` | 是否显示复制会议号按钮 |
| `isShowActions` | `boolean` | `true` | 是否显示操作按钮（未开始为取消与加入/签到，进行中为加入/签到，已结束与已取消为查看详情） |
| `isDisabled` | `boolean` | `false` | 是否禁用点击、复制与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由“会议”、会议标题、会议号与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onJoin` | `status: MeetingCardStatus` | 未开始或进行中点击加入/签到按钮（不会触发 onClick；禁用时不触发） |
| `onCancel` | - | 未开始时点击取消按钮（不会触发 onClick；禁用时不触发） |
| `onDetail` | `status: MeetingCardStatus` | 已结束或已取消时点击查看详情按钮（不会触发 onClick；禁用时不触发） |
| `onCopy` | `meetingNo: string` | 复制会议号成功后触发（不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `MeetingCardStatus` | 当前状态（非法值回退为 upcoming） |
| `join` | `() => void` | 加入/签到（仅 upcoming 或 ongoing 状态且未禁用时触发 onJoin） |
| `cancel` | `() => void` | 取消（仅 upcoming 状态且未禁用时触发 onCancel） |
| `copy` | `() => void` | 复制会议号（禁用或不可复制时不执行） |
