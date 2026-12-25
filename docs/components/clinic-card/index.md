---
layout: doc
outline: deep
title: ClinicCard 就诊卡片
titleTemplate: SeeYouUI - ClinicCard 就诊卡片
description: SeeYouUI 组件库 seeClinicCard 就诊卡片组件
iframeSrc: /pages/seeClinicCard/index
---

# ClinicCard 就诊卡片

就诊卡片：展示医院与科室、医生姓名与职称、就诊号/排队号（可复制）、就诊人、就诊时间与诊室/楼层、挂号费，支持已预约/候诊中/就诊中/已完成/已取消/已过号状态；已预约显示取消预约与签到按钮，候诊中显示查看排队按钮，就诊中显示查看详情按钮，已完成显示重新预约与查看报告按钮，已取消与已过号显示查看详情与重新预约按钮，常用于互联网医院、门诊挂号与就诊记录列表。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-clinic-card
    hospital="市第一人民医院"
    department="心血管内科"
    doctor-name="王医生"
    doctor-title="主任医师"
    queue-no="A012"
    patient-name="张三"
    appointment-time="2026-12-26 09:30"
    room="门诊楼 3F 305"
    :fee="25"
    status="booked"
    @onCheckIn="onCheckIn"
    @onCancel="onCancel"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onCheckIn = (status) => console.log('checkIn', status)
const onCancel = (status) => console.log('cancel', status)
const onCopy = (code) => console.log('copy', code)
const onClick = () => console.log('click')
</script>
```

department 为空时不显示科室；queueNo 为空时不显示就诊号与复制按钮；doctorName 与 doctorTitle 都为空时不显示医生行；patientName 为空时不显示就诊人；appointmentTime 与 room 都为空时不显示该行。

fee 支持数字或字符串：非负有限数字或数字字符串保留两位小数并加上 currency（默认 ¥），非数字字符串原样显示，为空、负数或非有限数字时不显示挂号费。

已预约时，点击取消预约按钮触发 onCancel，点击签到按钮触发 onCheckIn；候诊中时，点击查看排队按钮触发 onViewQueue；就诊中时，点击查看详情按钮触发 onDetail；已完成时，点击重新预约按钮触发 onRebook，点击查看报告按钮触发 onReport；已取消或已过号时，点击查看详情按钮触发 onDetail，点击重新预约按钮触发 onRebook。这些事件的参数都为当前状态，按钮的点击都不会触发 onClick；点击卡片其他区域触发 onClick。

## 复制就诊号

点击复制按钮通过 `uni.setClipboardData` 复制就诊号，复制成功后触发 onCopy，参数为就诊号；复制按钮的点击不会触发 onClick。isCopyable 为 false 时不显示复制按钮，可通过 copyText 自定义复制按钮文案。isDisabled 为 true 时不显示复制按钮，调用 expose 的 copy 也不会复制。

## 状态

```vue
<template>
  <see-clinic-card hospital="市第一人民医院" department="呼吸内科" doctor-name="李医生" queue-no="B007" status="waiting" @onViewQueue="onViewQueue" />
  <see-clinic-card hospital="市第一人民医院" department="呼吸内科" doctor-name="李医生" queue-no="B007" status="inProgress" @onDetail="onDetail" />
  <see-clinic-card hospital="市中医院" department="针灸科" doctor-name="赵医生" queue-no="C021" status="completed" @onRebook="onRebook" @onReport="onReport" />
  <see-clinic-card hospital="市中医院" department="骨科" doctor-name="孙医生" queue-no="D003" status="canceled" @onDetail="onDetail" @onRebook="onRebook" />
  <see-clinic-card hospital="市第一人民医院" department="眼科" doctor-name="周医生" queue-no="E015" status="missed" @onDetail="onDetail" @onRebook="onRebook" />
</template>

<script setup>
const onViewQueue = (status) => console.log('viewQueue', status)
const onDetail = (status) => console.log('detail', status)
const onRebook = (status) => console.log('rebook', status)
const onReport = (status) => console.log('report', status)
</script>
```

状态标签按状态显示：booked 为“已预约”，waiting 为“候诊中”，inProgress 为“就诊中”，completed 为“已完成”，canceled 为“已取消”，missed 为“已过号”。booked 状态显示“取消预约”与“签到”按钮；waiting 状态显示“查看排队”按钮；inProgress 状态显示“查看详情”按钮；completed 状态显示“重新预约”与“查看报告”按钮；canceled 与 missed 状态显示“查看详情”与“重新预约”按钮。非法的 status 回退为 booked。可通过 cancelText、checkInText、viewQueueText、detailText、reportText 与 rebookText 自定义按钮文案。

expose 的 cancel 与 checkIn 仅在 booked 状态且未禁用时分别触发 onCancel 与 onCheckIn；expose 的 viewQueue 仅在 waiting 状态且未禁用时触发 onViewQueue；expose 的 report 仅在 completed 状态且未禁用时触发 onReport；expose 的 rebook 仅在 completed、canceled 或 missed 状态且未禁用时触发 onRebook，其他情况下调用不会触发事件。

## 隐藏按钮与禁用

```vue
<template>
  <see-clinic-card hospital="市第一人民医院" department="心血管内科" queue-no="A012" status="booked" :is-show-actions="false" />
  <see-clinic-card hospital="市第一人民医院" department="心血管内科" queue-no="A012" status="booked" is-disabled />
</template>
```

isShowActions 为 false 时不显示操作按钮区域。isDisabled 为 true 时操作按钮置灰且点击不触发事件，点击卡片也不触发 onClick，复制按钮不显示。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `hospital` | `string` | `''` | 医院名称 |
| `department` | `string` | `''` | 科室；为空时不显示 |
| `doctorName` | `string` | `''` | 医生姓名；与职称为空时不显示医生行 |
| `doctorTitle` | `string` | `''` | 医生职称；与姓名为空时不显示医生行 |
| `queueNo` | `string` | `''` | 就诊号 / 排队号；为空时不显示 |
| `patientName` | `string` | `''` | 就诊人姓名；为空时不显示 |
| `appointmentTime` | `string` | `''` | 就诊时间文案；与诊室为空时不显示该行 |
| `room` | `string` | `''` | 诊室 / 楼层；与就诊时间为空时不显示该行 |
| `fee` | `number \| string` | `''` | 挂号费；非负有限数字或数字字符串保留两位小数并加货币符号，非数字字符串原样显示，为空、负数或非有限数字不显示 |
| `currency` | `string` | `'¥'` | 货币符号（挂号费为数字时使用） |
| `status` | `'booked' \| 'waiting' \| 'inProgress' \| 'completed' \| 'canceled' \| 'missed'` | `'booked'` | 状态；非法值回退为 booked |
| `cancelText` | `string` | `''` | 自定义取消预约按钮文案；为空时使用内置文案 |
| `checkInText` | `string` | `''` | 自定义签到按钮文案；为空时使用内置文案 |
| `viewQueueText` | `string` | `''` | 自定义查看排队按钮文案；为空时使用内置文案 |
| `detailText` | `string` | `''` | 自定义查看详情按钮文案；为空时使用内置文案 |
| `reportText` | `string` | `''` | 自定义查看报告按钮文案；为空时使用内置文案 |
| `rebookText` | `string` | `''` | 自定义重新预约按钮文案；为空时使用内置文案 |
| `copyText` | `string` | `''` | 自定义复制按钮文案；为空时使用内置文案 |
| `isCopyable` | `boolean` | `true` | 是否显示复制就诊号按钮 |
| `isShowActions` | `boolean` | `true` | 是否显示操作按钮（已预约为取消预约与签到，候诊中为查看排队，就诊中为查看详情，已完成为重新预约与查看报告，已取消与已过号为查看详情与重新预约） |
| `isDisabled` | `boolean` | `false` | 是否禁用点击、复制与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由“就诊”、医院、科室、就诊号与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onCancel` | `status: ClinicCardStatus` | 已预约时点击取消预约按钮（不会触发 onClick；禁用时不触发） |
| `onCheckIn` | `status: ClinicCardStatus` | 已预约时点击签到按钮（不会触发 onClick；禁用时不触发） |
| `onViewQueue` | `status: ClinicCardStatus` | 候诊中时点击查看排队按钮（不会触发 onClick；禁用时不触发） |
| `onDetail` | `status: ClinicCardStatus` | 就诊中、已取消或已过号时点击查看详情按钮（不会触发 onClick；禁用时不触发） |
| `onReport` | `status: ClinicCardStatus` | 已完成时点击查看报告按钮（不会触发 onClick；禁用时不触发） |
| `onRebook` | `status: ClinicCardStatus` | 已完成、已取消或已过号时点击重新预约按钮（不会触发 onClick；禁用时不触发） |
| `onCopy` | `queueNo: string` | 复制就诊号成功后触发（不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `ClinicCardStatus` | 当前状态（非法值回退为 booked） |
| `cancel` | `() => void` | 取消预约（仅 booked 状态且未禁用时触发 onCancel） |
| `checkIn` | `() => void` | 签到（仅 booked 状态且未禁用时触发 onCheckIn） |
| `viewQueue` | `() => void` | 查看排队（仅 waiting 状态且未禁用时触发 onViewQueue） |
| `report` | `() => void` | 查看报告（仅 completed 状态且未禁用时触发 onReport） |
| `rebook` | `() => void` | 重新预约（仅 completed、canceled 或 missed 状态且未禁用时触发 onRebook） |
| `copy` | `() => void` | 复制就诊号（禁用或不可复制时不执行） |
