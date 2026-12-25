---
layout: doc
outline: deep
title: OvertimeCard 加班卡片
titleTemplate: SeeYouUI - OvertimeCard 加班卡片
description: SeeYouUI 组件库 seeOvertimeCard 加班卡片组件
iframeSrc: /pages/seeOvertimeCard/index
---

# OvertimeCard 加班卡片

加班卡片：展示加班标题、加班单号（可复制）、申请人、开始/结束时间与加班时长、补偿方式（加班费/调休）与加班事由，支持待审批/已通过/已驳回/已撤销状态；待审批时申请人视角显示撤销按钮，审批人视角显示驳回与同意按钮，其他状态显示查看详情按钮，常用于企业 OA 加班申请、人事审批与考勤统计列表。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-overtime-card
    title="周末加班"
    overtime-no="JB202612250001"
    applicant="张三"
    start-time="2026-12-26 09:00"
    end-time="2026-12-26 18:00"
    :hours="8"
    compensation="compOff"
    reason="版本上线支持"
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

overtimeNo 为空时不显示加班单号与复制按钮；applicant 为空时不显示申请人；startTime、endTime 与 hours 都为空时不显示时间区，其中 startTime 或 endTime 为空时对应位置显示“-”。hours 为数字时按“小时”单位显示（如 8 小时），为字符串时原样显示，为负数或非有限数字时不显示。compensation 为 pay 时显示“加班费”，为 compOff 时显示“调休”，为空或非法值时不显示补偿方式。reason 为空时不显示加班事由；事由最多显示 2 行，超出部分省略。

待审批且为申请人视角（isApprover 为 false）时，点击撤销按钮触发 onWithdraw；待审批且为审批人视角（isApprover 为 true）时，点击同意按钮触发 onApprove，点击驳回按钮触发 onReject；其他状态点击查看详情按钮触发 onDetail，参数为当前状态。这些按钮的点击都不会触发 onClick；点击卡片其他区域触发 onClick。

## 复制加班单号

点击复制按钮通过 `uni.setClipboardData` 复制加班单号，复制成功后触发 onCopy，参数为加班单号；复制按钮的点击不会触发 onClick。isCopyable 为 false 时不显示复制按钮，可通过 copyText 自定义复制按钮文案。isDisabled 为 true 时不显示复制按钮，调用 expose 的 copy 也不会复制。

## 审批人视角

```vue
<template>
  <see-overtime-card
    title="工作日加班"
    overtime-no="JB202612250002"
    applicant="李四"
    start-time="2026-12-25 19:00"
    end-time="2026-12-25 22:00"
    hours="3 小时"
    compensation="pay"
    reason="紧急修复线上问题"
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

isApprover 只影响待审批状态的按钮；已通过、已驳回与已撤销状态下，两种视角都显示“查看详情”按钮。

## 状态

```vue
<template>
  <see-overtime-card title="节假日加班" overtime-no="JB202612250003" applicant="王五" :hours="6" compensation="pay" status="approved" @onDetail="onDetail" />
  <see-overtime-card title="夜班加班" overtime-no="JB202612240004" applicant="赵六" :hours="3.5" compensation="compOff" status="rejected" @onDetail="onDetail" />
  <see-overtime-card title="周末加班" overtime-no="JB202612250005" applicant="张三" :hours="4" status="canceled" @onDetail="onDetail" />
</template>

<script setup>
const onDetail = (status) => console.log('detail', status)
</script>
```

状态标签按状态显示：pending 为“待审批”，approved 为“已通过”，rejected 为“已驳回”，canceled 为“已撤销”。pending 状态在申请人视角显示“撤销”按钮，在审批人视角显示“驳回”与“同意”按钮；approved、rejected 与 canceled 状态显示“查看详情”按钮。非法的 status 回退为 pending。可通过 withdrawText、approveText、rejectText 与 detailText 自定义按钮文案。

expose 的 withdraw 仅在 pending 状态、申请人视角且未禁用时触发 onWithdraw；expose 的 approve 与 reject 仅在 pending 状态、审批人视角且未禁用时分别触发 onApprove 与 onReject，其他情况下调用不会触发事件。

## 隐藏按钮与禁用

```vue
<template>
  <see-overtime-card title="周末加班" overtime-no="JB202612250006" applicant="张三" :hours="4" status="pending" :is-show-actions="false" />
  <see-overtime-card title="周末加班" overtime-no="JB202612250006" applicant="张三" :hours="4" status="pending" is-disabled />
</template>
```

isShowActions 为 false 时不显示操作按钮区域。isDisabled 为 true 时操作按钮置灰且点击不触发事件，点击卡片也不触发 onClick，复制按钮不显示。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | `string` | `''` | 加班标题 |
| `overtimeNo` | `string` | `''` | 加班单号；为空时不显示 |
| `applicant` | `string` | `''` | 申请人；为空时不显示 |
| `startTime` | `string` | `''` | 开始时间文案；为空时显示 - |
| `endTime` | `string` | `''` | 结束时间文案；为空时显示 - |
| `hours` | `number \| string` | `''` | 加班时长；数字按“小时”单位显示，字符串原样显示；为空、负数或非有限数字时不显示 |
| `compensation` | `'pay' \| 'compOff' \| ''` | `''` | 补偿方式；pay 为加班费，compOff 为调休；为空或非法值时不显示 |
| `reason` | `string` | `''` | 加班事由；为空时不显示；最多显示 2 行，超出省略 |
| `status` | `'pending' \| 'approved' \| 'rejected' \| 'canceled'` | `'pending'` | 状态；非法值回退为 pending |
| `isApprover` | `boolean` | `false` | 是否为审批人视角；待审批时显示驳回与同意按钮，否则显示撤销按钮 |
| `withdrawText` | `string` | `''` | 自定义撤销按钮文案；为空时使用内置文案 |
| `approveText` | `string` | `''` | 自定义同意按钮文案；为空时使用内置文案 |
| `rejectText` | `string` | `''` | 自定义驳回按钮文案；为空时使用内置文案 |
| `detailText` | `string` | `''` | 自定义查看详情按钮文案；为空时使用内置文案 |
| `copyText` | `string` | `''` | 自定义复制按钮文案；为空时使用内置文案 |
| `isCopyable` | `boolean` | `true` | 是否显示复制加班单号按钮 |
| `isShowActions` | `boolean` | `true` | 是否显示操作按钮（待审批时申请人为撤销、审批人为驳回与同意，其他状态为查看详情） |
| `isDisabled` | `boolean` | `false` | 是否禁用点击、复制与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由“加班”、加班标题、加班单号与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onWithdraw` | - | 待审批且为申请人视角时点击撤销按钮（不会触发 onClick；禁用时不触发） |
| `onApprove` | - | 待审批且为审批人视角时点击同意按钮（不会触发 onClick；禁用时不触发） |
| `onReject` | - | 待审批且为审批人视角时点击驳回按钮（不会触发 onClick；禁用时不触发） |
| `onDetail` | `status: OvertimeCardStatus` | 已通过、已驳回或已撤销时点击查看详情按钮（不会触发 onClick；禁用时不触发） |
| `onCopy` | `overtimeNo: string` | 复制加班单号成功后触发（不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `OvertimeCardStatus` | 当前状态（非法值回退为 pending） |
| `withdraw` | `() => void` | 撤销（仅 pending 状态、申请人视角且未禁用时触发 onWithdraw） |
| `approve` | `() => void` | 同意（仅 pending 状态、审批人视角且未禁用时触发 onApprove） |
| `reject` | `() => void` | 驳回（仅 pending 状态、审批人视角且未禁用时触发 onReject） |
| `copy` | `() => void` | 复制加班单号（禁用或不可复制时不执行） |
