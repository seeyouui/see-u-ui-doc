---
layout: doc
outline: deep
title: ParcelCard 包裹卡片
titleTemplate: SeeYouUI - ParcelCard 包裹卡片
description: SeeYouUI 组件库 seeParcelCard 包裹卡片组件
iframeSrc: /pages/seeParcelCard/index
---

# ParcelCard 包裹卡片

包裹卡片：展示快递公司、运单号（可复制）、取件码、快递柜/驿站位置、收件人、到达时间与逾期时间，支持运输中/待取件/已取件/已逾期/已退回状态；运输中显示查看物流按钮，待取件/已逾期显示出示取件码与取件按钮，已取件/已退回显示查看详情按钮，常用于快递柜取件、驿站代收与包裹物流列表。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-parcel-card
    courier="顺丰速运"
    tracking-no="SF1234567890123"
    pickup-code="8-2-1605"
    location="1 号楼大厅 A 柜 12 格"
    recipient="张三"
    arrival-time="2026-12-25 10:20"
    overdue-time="2026-12-27 10:20"
    status="arrived"
    @onShowCode="onShowCode"
    @onPickup="onPickup"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onShowCode = (status) => console.log('showCode', status)
const onPickup = (status) => console.log('pickup', status)
const onCopy = (no) => console.log('copy', no)
const onClick = () => console.log('click')
</script>
```

trackingNo 为空时不显示运单号与复制按钮；pickupCode、location、recipient、arrivalTime 与 overdueTime 为空时分别不显示对应行。

运输中时点击查看物流按钮触发 onTrack，参数为当前状态；待取件或已逾期时点击出示取件码按钮触发 onShowCode，点击取件按钮触发 onPickup，参数均为当前状态；已取件或已退回时点击查看详情按钮触发 onDetail，参数为当前状态。这些按钮的点击都不会触发 onClick；点击卡片其他区域触发 onClick。

## 复制运单号

点击复制按钮通过 `uni.setClipboardData` 复制运单号，复制成功后触发 onCopy，参数为运单号；复制按钮的点击不会触发 onClick。isCopyable 为 false 时不显示复制按钮，可通过 copyText 自定义复制按钮文案。isDisabled 为 true 时不显示复制按钮，调用 expose 的 copy 也不会复制。

## 运输中

```vue
<template>
  <see-parcel-card courier="中通快递" tracking-no="ZT9876543210987" recipient="李四" status="inTransit" @onTrack="onTrack" />
</template>

<script setup>
const onTrack = (status) => console.log('track', status)
</script>
```

expose 的 track 仅在 inTransit 状态且未禁用时触发 onTrack，其他情况下调用不会触发事件。

## 状态

```vue
<template>
  <see-parcel-card courier="圆通速递" tracking-no="YT5566778899001" pickup-code="3-5-0812" status="overdue" @onShowCode="onShowCode" @onPickup="onPickup" />
  <see-parcel-card courier="京东物流" tracking-no="JD0011223344556" status="pickedUp" @onDetail="onDetail" />
  <see-parcel-card courier="韵达快递" tracking-no="YD6677889900112" status="returned" @onDetail="onDetail" />
</template>

<script setup>
const onShowCode = (status) => console.log('showCode', status)
const onPickup = (status) => console.log('pickup', status)
const onDetail = (status) => console.log('detail', status)
</script>
```

状态标签按状态显示：inTransit 为“运输中”，arrived 为“待取件”，pickedUp 为“已取件”，overdue 为“已逾期”，returned 为“已退回”。已逾期时取件码与逾期时间显示为警告色。inTransit 状态显示“查看物流”按钮；arrived 与 overdue 状态显示“出示取件码”与“取件”按钮；pickedUp 与 returned 状态显示“查看详情”按钮。非法的 status 回退为 inTransit。可通过 trackText、showCodeText、pickupText 与 detailText 自定义按钮文案。

expose 的 showCode 与 pickup 仅在 arrived 或 overdue 状态且未禁用时分别触发 onShowCode 与 onPickup，其他情况下调用不会触发事件。

## 隐藏按钮与禁用

```vue
<template>
  <see-parcel-card courier="顺丰速运" tracking-no="SF1234567890124" status="arrived" :is-show-actions="false" />
  <see-parcel-card courier="顺丰速运" tracking-no="SF1234567890124" status="arrived" is-disabled />
</template>
```

isShowActions 为 false 时不显示操作按钮区域。isDisabled 为 true 时操作按钮置灰且点击不触发事件，点击卡片也不触发 onClick，复制按钮不显示。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `courier` | `string` | `''` | 快递公司名称 |
| `trackingNo` | `string` | `''` | 运单号；为空时不显示 |
| `pickupCode` | `string` | `''` | 取件码；为空时不显示 |
| `location` | `string` | `''` | 快递柜/驿站位置；为空时不显示 |
| `recipient` | `string` | `''` | 收件人；为空时不显示 |
| `arrivalTime` | `string` | `''` | 到达时间文案；为空时不显示 |
| `overdueTime` | `string` | `''` | 逾期/截止时间文案；为空时不显示 |
| `status` | `'inTransit' \| 'arrived' \| 'pickedUp' \| 'overdue' \| 'returned'` | `'inTransit'` | 状态；非法值回退为 inTransit |
| `trackText` | `string` | `''` | 自定义查看物流按钮文案；为空时使用内置文案 |
| `pickupText` | `string` | `''` | 自定义取件按钮文案；为空时使用内置文案 |
| `showCodeText` | `string` | `''` | 自定义出示取件码按钮文案；为空时使用内置文案 |
| `detailText` | `string` | `''` | 自定义查看详情按钮文案；为空时使用内置文案 |
| `copyText` | `string` | `''` | 自定义复制按钮文案；为空时使用内置文案 |
| `isCopyable` | `boolean` | `true` | 是否显示复制运单号按钮 |
| `isShowActions` | `boolean` | `true` | 是否显示操作按钮（运输中为查看物流，待取件/已逾期为出示取件码与取件，已取件/已退回为查看详情） |
| `isDisabled` | `boolean` | `false` | 是否禁用点击、复制与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由“包裹”、快递公司、运单号与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onTrack` | `status: ParcelCardStatus` | 运输中时点击查看物流按钮（不会触发 onClick；禁用时不触发） |
| `onPickup` | `status: ParcelCardStatus` | 待取件或已逾期时点击取件按钮（不会触发 onClick；禁用时不触发） |
| `onShowCode` | `status: ParcelCardStatus` | 待取件或已逾期时点击出示取件码按钮（不会触发 onClick；禁用时不触发） |
| `onDetail` | `status: ParcelCardStatus` | 已取件或已退回时点击查看详情按钮（不会触发 onClick；禁用时不触发） |
| `onCopy` | `trackingNo: string` | 复制运单号成功后触发（不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `ParcelCardStatus` | 当前状态（非法值回退为 inTransit） |
| `track` | `() => void` | 查看物流（仅 inTransit 状态且未禁用时触发 onTrack） |
| `pickup` | `() => void` | 取件（仅 arrived/overdue 状态且未禁用时触发 onPickup） |
| `showCode` | `() => void` | 出示取件码（仅 arrived/overdue 状态且未禁用时触发 onShowCode） |
| `copy` | `() => void` | 复制运单号（禁用或不可复制时不执行） |
