---
layout: doc
outline: deep
title: GymCard 健身卡
titleTemplate: SeeYouUI - GymCard 健身卡
description: SeeYouUI 组件库 seeGymCard 健身卡组件
iframeSrc: /pages/seeGymCard/index
---

# GymCard 健身卡

健身卡：展示场馆名称、卡号/预约码（可复制）、课程/套餐名称、教练、时间/有效期、剩余次数/天数与位置，支持生效中/已预约/已签到/已完成/已过期/已冻结状态；已预约显示取消预约与签到按钮，生效中显示查看详情与预约按钮，已过期显示查看详情与续费按钮，已冻结显示查看详情与解冻按钮，已签到与已完成显示查看详情与评价按钮，常用于健身房、运动场馆预约与会员卡列表。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-gym-card
    venue="星动健身（科技园店）"
    plan="年卡会员"
    card-code="GYM2026120001"
    coach="李教练"
    period="2026-01-01 至 2026-12-31"
    :remaining="365"
    remaining-unit="days"
    location="3F 力量区"
    status="active"
    @onBook="onBook"
    @onDetail="onDetail"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onBook = (status) => console.log('book', status)
const onDetail = (status) => console.log('detail', status)
const onCopy = (code) => console.log('copy', code)
const onClick = () => console.log('click')
</script>
```

plan 为空时不显示课程/套餐名称；cardCode 为空时不显示卡号与复制按钮；coach 与 location 都为空时不显示教练与位置行；period 与 remaining 都为空（或 remaining 无效）时不显示时间与剩余行。

remaining 支持数字或字符串：非负有限数字或数字字符串向下取整，remainingUnit 为 sessions 时显示为“N 次”（英文为“N sessions”），为 days 时显示为“N 天”（英文为“N days”），非法的 remainingUnit 按 sessions 处理；非数字字符串原样显示，为空、负数或非有限数字时不显示。

生效中时，点击查看详情按钮触发 onDetail，点击预约按钮触发 onBook；已预约时，点击取消预约按钮触发 onCancel，点击签到按钮触发 onCheckIn；已过期时，点击查看详情按钮触发 onDetail，点击续费按钮触发 onRenew；已冻结时，点击查看详情按钮触发 onDetail，点击解冻按钮触发 onUnfreeze；已签到或已完成时，点击查看详情按钮触发 onDetail，点击评价按钮触发 onReview。这些事件的参数都为当前状态，按钮的点击都不会触发 onClick；点击卡片其他区域触发 onClick。

## 复制卡号

点击复制按钮通过 `uni.setClipboardData` 复制卡号/预约码，复制成功后触发 onCopy，参数为卡号/预约码；复制按钮的点击不会触发 onClick。isCopyable 为 false 时不显示复制按钮，可通过 copyText 自定义复制按钮文案。isDisabled 为 true 时不显示复制按钮，调用 expose 的 copy 也不会复制。

## 状态

```vue
<template>
  <see-gym-card venue="星动健身（科技园店）" plan="动感单车课" card-code="BK20261226008" :remaining="8" status="booked" @onCancel="onCancel" @onCheckIn="onCheckIn" />
  <see-gym-card venue="星动健身（海岸城店）" plan="私教体验课" card-code="BK20261225012" status="checkedIn" @onReview="onReview" @onDetail="onDetail" />
  <see-gym-card venue="星动健身（海岸城店）" plan="瑜伽团课" card-code="BK20261220003" remaining="不限次" status="completed" @onReview="onReview" @onDetail="onDetail" />
  <see-gym-card venue="星动健身（科技园店）" plan="季卡会员" card-code="GYM2026090007" :remaining="0" remaining-unit="days" status="expired" @onRenew="onRenew" @onDetail="onDetail" />
  <see-gym-card venue="星动健身（科技园店）" plan="年卡会员" card-code="GYM2026030015" remaining="120" remaining-unit="days" status="frozen" @onUnfreeze="onUnfreeze" @onDetail="onDetail" />
</template>

<script setup>
const onCancel = (status) => console.log('cancel', status)
const onCheckIn = (status) => console.log('checkIn', status)
const onReview = (status) => console.log('review', status)
const onDetail = (status) => console.log('detail', status)
const onRenew = (status) => console.log('renew', status)
const onUnfreeze = (status) => console.log('unfreeze', status)
</script>
```

状态标签按状态显示：active 为“生效中”，booked 为“已预约”，checkedIn 为“已签到”，completed 为“已完成”，expired 为“已过期”，frozen 为“已冻结”。booked 状态显示“取消预约”与“签到”按钮；active 状态显示“查看详情”与“预约”按钮；expired 状态显示“查看详情”与“续费”按钮；frozen 状态显示“查看详情”与“解冻”按钮；checkedIn 与 completed 状态显示“查看详情”与“评价”按钮。非法的 status 回退为 active。可通过 bookText、cancelText、checkInText、renewText、unfreezeText、reviewText 与 detailText 自定义按钮文案。

expose 的 book 仅在 active 状态且未禁用时触发 onBook；expose 的 cancel 与 checkIn 仅在 booked 状态且未禁用时分别触发 onCancel 与 onCheckIn；expose 的 renew 仅在 expired 状态且未禁用时触发 onRenew；expose 的 unfreeze 仅在 frozen 状态且未禁用时触发 onUnfreeze；expose 的 review 仅在 checkedIn 或 completed 状态且未禁用时触发 onReview；expose 的 detail 在 booked 以外的状态且未禁用时触发 onDetail，其他情况下调用不会触发事件。

## 隐藏按钮与禁用

```vue
<template>
  <see-gym-card venue="星动健身（科技园店）" card-code="GYM2026120001" status="active" :is-show-actions="false" />
  <see-gym-card venue="星动健身（科技园店）" card-code="GYM2026120001" status="booked" is-disabled />
</template>
```

isShowActions 为 false 时不显示操作按钮区域。isDisabled 为 true 时操作按钮置灰且点击不触发事件，点击卡片也不触发 onClick，复制按钮不显示。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `venue` | `string` | `''` | 场馆名称 |
| `plan` | `string` | `''` | 课程 / 套餐名称；为空时不显示 |
| `cardCode` | `string` | `''` | 卡号 / 预约码；为空时不显示 |
| `coach` | `string` | `''` | 教练；为空时不显示 |
| `period` | `string` | `''` | 时间 / 有效期文案；为空时不显示 |
| `remaining` | `number \| string` | `''` | 剩余次数 / 天数；非负有限数字或数字字符串向下取整并按 remainingUnit 显示为“N 次”或“N 天”，非数字字符串原样显示，为空、负数或非有限数字不显示 |
| `remainingUnit` | `'sessions' \| 'days'` | `'sessions'` | 剩余量单位；sessions 为次数，days 为天数，非法值按 sessions 处理 |
| `location` | `string` | `''` | 位置；为空时不显示 |
| `status` | `'active' \| 'booked' \| 'checkedIn' \| 'completed' \| 'expired' \| 'frozen'` | `'active'` | 状态；非法值回退为 active |
| `bookText` | `string` | `''` | 自定义预约按钮文案；为空时使用内置文案 |
| `cancelText` | `string` | `''` | 自定义取消预约按钮文案；为空时使用内置文案 |
| `checkInText` | `string` | `''` | 自定义签到按钮文案；为空时使用内置文案 |
| `renewText` | `string` | `''` | 自定义续费按钮文案；为空时使用内置文案 |
| `unfreezeText` | `string` | `''` | 自定义解冻按钮文案；为空时使用内置文案 |
| `reviewText` | `string` | `''` | 自定义评价按钮文案；为空时使用内置文案 |
| `detailText` | `string` | `''` | 自定义查看详情按钮文案；为空时使用内置文案 |
| `copyText` | `string` | `''` | 自定义复制按钮文案；为空时使用内置文案 |
| `isCopyable` | `boolean` | `true` | 是否显示复制卡号按钮 |
| `isShowActions` | `boolean` | `true` | 是否显示操作按钮（已预约为取消预约与签到，生效中为查看详情与预约，已过期为查看详情与续费，已冻结为查看详情与解冻，已签到与已完成为查看详情与评价） |
| `isDisabled` | `boolean` | `false` | 是否禁用点击、复制与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由“健身卡”、场馆名称、卡号与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onBook` | `status: GymCardStatus` | 生效中时点击预约按钮（不会触发 onClick；禁用时不触发） |
| `onCancel` | `status: GymCardStatus` | 已预约时点击取消预约按钮（不会触发 onClick；禁用时不触发） |
| `onCheckIn` | `status: GymCardStatus` | 已预约时点击签到按钮（不会触发 onClick；禁用时不触发） |
| `onRenew` | `status: GymCardStatus` | 已过期时点击续费按钮（不会触发 onClick；禁用时不触发） |
| `onUnfreeze` | `status: GymCardStatus` | 已冻结时点击解冻按钮（不会触发 onClick；禁用时不触发） |
| `onReview` | `status: GymCardStatus` | 已签到或已完成时点击评价按钮（不会触发 onClick；禁用时不触发） |
| `onDetail` | `status: GymCardStatus` | 已预约以外的状态点击查看详情按钮（不会触发 onClick；禁用时不触发） |
| `onCopy` | `cardCode: string` | 复制卡号/预约码成功后触发（不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `GymCardStatus` | 当前状态（非法值回退为 active） |
| `book` | `() => void` | 预约（仅 active 状态且未禁用时触发 onBook） |
| `cancel` | `() => void` | 取消预约（仅 booked 状态且未禁用时触发 onCancel） |
| `checkIn` | `() => void` | 签到（仅 booked 状态且未禁用时触发 onCheckIn） |
| `renew` | `() => void` | 续费（仅 expired 状态且未禁用时触发 onRenew） |
| `unfreeze` | `() => void` | 解冻（仅 frozen 状态且未禁用时触发 onUnfreeze） |
| `review` | `() => void` | 评价（仅 checkedIn 或 completed 状态且未禁用时触发 onReview） |
| `detail` | `() => void` | 查看详情（除 booked 状态外且未禁用时触发 onDetail） |
| `copy` | `() => void` | 复制卡号/预约码（禁用或不可复制时不执行） |
