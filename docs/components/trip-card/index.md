---
layout: doc
outline: deep
title: TripCard 出差卡片
titleTemplate: SeeYouUI - TripCard 出差卡片
description: SeeYouUI 组件库 seeTripCard 出差卡片组件
iframeSrc: /pages/seeTripCard/index
---

# TripCard 出差卡片

出差卡片：展示出差标题、出差单号（可复制）、申请人、出发/目的城市、开始/结束日期与出差天数、交通方式、预算与出差事由，支持待审批/已通过/已驳回/出差中/已完成/已撤销状态；待审批时申请人视角显示撤销按钮，审批人视角显示驳回与同意按钮，其他状态显示查看详情按钮，常用于企业 OA 出差申请、差旅审批与行程列表。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-trip-card
    title="上海客户拜访"
    trip-no="CC202612250001"
    applicant="张三"
    departure="北京"
    destination="上海"
    start-date="2026-12-28"
    end-date="2026-12-30"
    duration="3 天"
    transport="高铁"
    budget="¥3,500.00"
    reason="拜访重点客户"
    status="pending"
    @onWithdraw="onWithdraw"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onWithdraw = () => console.log('withdraw')
const onCopy = (no) => console.log('copy', no)
const onClick = () => console.log('click')
</script>
```

tripNo 为空时不显示出差单号与复制按钮；applicant 为空时不显示申请人；departure 与 destination 都为空时不显示行程，其中一方为空时对应位置显示“-”；startDate、endDate 与 duration 都为空时不显示日期区，其中 startDate 或 endDate 为空时对应位置显示“-”。transport、budget 为空时分别不显示交通方式与预算；reason 为空时不显示出差事由，事由最多显示 2 行，超出部分省略。

待审批且为申请人视角（isApprover 为 false）时，点击撤销按钮触发 onWithdraw；待审批且为审批人视角（isApprover 为 true）时，点击同意按钮触发 onApprove，点击驳回按钮触发 onReject；其他状态点击查看详情按钮触发 onDetail，参数为当前状态。这些按钮的点击都不会触发 onClick；点击卡片其他区域触发 onClick。

## 复制出差单号

点击复制按钮通过 `uni.setClipboardData` 复制出差单号，复制成功后触发 onCopy，参数为出差单号；复制按钮的点击不会触发 onClick。isCopyable 为 false 时不显示复制按钮，可通过 copyText 自定义复制按钮文案。isDisabled 为 true 时不显示复制按钮，调用 expose 的 copy 也不会复制。

## 审批人视角

```vue
<template>
  <see-trip-card
    title="深圳技术交流"
    trip-no="CC202612250002"
    applicant="李四"
    departure="广州"
    destination="深圳"
    start-date="2026-12-26"
    end-date="2026-12-26"
    duration="1 天"
    transport="城际列车"
    budget="¥800.00"
    reason="参加技术交流会"
    status="pending"
    is-approver
    @onApprove="onApprove"
    @onReject="onReject"
  />
</template>

<script setup>
const onApprove = () => console.log('approve')
const onReject = () => console.log('reject')
</script>
```

isApprover 只影响待审批状态的按钮；已通过、已驳回、出差中、已完成与已撤销状态下，两种视角都显示“查看详情”按钮。

## 状态

```vue
<template>
  <see-trip-card title="杭州项目评审" trip-no="CC202612250003" departure="上海" destination="杭州" duration="3 天" status="approved" @onDetail="onDetail" />
  <see-trip-card title="成都供应商考察" trip-no="CC202612250004" departure="重庆" destination="成都" duration="4 天" status="ongoing" @onDetail="onDetail" />
  <see-trip-card title="南京展会" trip-no="CC202612250005" departure="北京" destination="南京" duration="2 天" status="completed" @onDetail="onDetail" />
  <see-trip-card title="武汉培训" trip-no="CC202612250006" departure="长沙" destination="武汉" duration="2 天" status="rejected" @onDetail="onDetail" />
  <see-trip-card title="西安调研" trip-no="CC202612250007" duration="1 天" status="canceled" @onDetail="onDetail" />
</template>

<script setup>
const onDetail = (status) => console.log('detail', status)
</script>
```

状态标签按状态显示：pending 为“待审批”，approved 为“已通过”，rejected 为“已驳回”，ongoing 为“出差中”，completed 为“已完成”，canceled 为“已撤销”。pending 状态在申请人视角显示“撤销”按钮，在审批人视角显示“驳回”与“同意”按钮；approved、rejected、ongoing、completed 与 canceled 状态显示“查看详情”按钮。非法的 status 回退为 pending。可通过 withdrawText、approveText、rejectText 与 detailText 自定义按钮文案。

expose 的 withdraw 仅在 pending 状态、申请人视角且未禁用时触发 onWithdraw；expose 的 approve 与 reject 仅在 pending 状态、审批人视角且未禁用时分别触发 onApprove 与 onReject，其他情况下调用不会触发事件。

## 隐藏按钮与禁用

```vue
<template>
  <see-trip-card title="上海客户拜访" trip-no="CC202612250008" departure="北京" destination="上海" duration="3 天" status="pending" :is-show-actions="false" />
  <see-trip-card title="上海客户拜访" trip-no="CC202612250008" departure="北京" destination="上海" duration="3 天" status="pending" is-disabled />
</template>
```

isShowActions 为 false 时不显示操作按钮区域。isDisabled 为 true 时操作按钮置灰且点击不触发事件，点击卡片也不触发 onClick，复制按钮不显示。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | `string` | `''` | 出差标题 |
| `tripNo` | `string` | `''` | 出差单号；为空时不显示 |
| `applicant` | `string` | `''` | 申请人；为空时不显示 |
| `departure` | `string` | `''` | 出发城市；与目的城市都为空时不显示行程，为空时显示 - |
| `destination` | `string` | `''` | 目的城市；与出发城市都为空时不显示行程，为空时显示 - |
| `startDate` | `string` | `''` | 开始日期文案；为空时显示 - |
| `endDate` | `string` | `''` | 结束日期文案；为空时显示 - |
| `duration` | `string` | `''` | 出差天数文案（如 3 天） |
| `transport` | `string` | `''` | 交通方式；为空时不显示 |
| `budget` | `string` | `''` | 预算文案；为空时不显示 |
| `reason` | `string` | `''` | 出差事由；为空时不显示；最多显示 2 行，超出省略 |
| `status` | `'pending' \| 'approved' \| 'rejected' \| 'ongoing' \| 'completed' \| 'canceled'` | `'pending'` | 状态；非法值回退为 pending |
| `isApprover` | `boolean` | `false` | 是否为审批人视角；待审批时显示驳回与同意按钮，否则显示撤销按钮 |
| `withdrawText` | `string` | `''` | 自定义撤销按钮文案；为空时使用内置文案 |
| `approveText` | `string` | `''` | 自定义同意按钮文案；为空时使用内置文案 |
| `rejectText` | `string` | `''` | 自定义驳回按钮文案；为空时使用内置文案 |
| `detailText` | `string` | `''` | 自定义查看详情按钮文案；为空时使用内置文案 |
| `copyText` | `string` | `''` | 自定义复制按钮文案；为空时使用内置文案 |
| `isCopyable` | `boolean` | `true` | 是否显示复制出差单号按钮 |
| `isShowActions` | `boolean` | `true` | 是否显示操作按钮（待审批时申请人为撤销、审批人为驳回与同意，其他状态为查看详情） |
| `isDisabled` | `boolean` | `false` | 是否禁用点击、复制与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由“出差”、出差标题、出差单号与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onWithdraw` | - | 待审批且为申请人视角时点击撤销按钮（不会触发 onClick；禁用时不触发） |
| `onApprove` | - | 待审批且为审批人视角时点击同意按钮（不会触发 onClick；禁用时不触发） |
| `onReject` | - | 待审批且为审批人视角时点击驳回按钮（不会触发 onClick；禁用时不触发） |
| `onDetail` | `status: TripCardStatus` | 点击查看详情按钮（不会触发 onClick；禁用时不触发） |
| `onCopy` | `tripNo: string` | 复制出差单号成功后触发（不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `TripCardStatus` | 当前状态（非法值回退为 pending） |
| `withdraw` | `() => void` | 撤销（仅 pending 状态、申请人视角且未禁用时触发 onWithdraw） |
| `approve` | `() => void` | 同意（仅 pending 状态、审批人视角且未禁用时触发 onApprove） |
| `reject` | `() => void` | 驳回（仅 pending 状态、审批人视角且未禁用时触发 onReject） |
| `copy` | `() => void` | 复制出差单号（禁用或不可复制时不执行） |
