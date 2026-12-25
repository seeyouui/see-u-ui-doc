---
layout: doc
outline: deep
title: VisitorCard 访客卡片
titleTemplate: SeeYouUI - VisitorCard 访客卡片
description: SeeYouUI 组件库 seeVisitorCard 访客卡片组件
iframeSrc: /pages/seeVisitorCard/index
---

# VisitorCard 访客卡片

访客卡片：展示访客姓名、单位、电话、访客单号/通行码（可复制）、被访人、来访时间、地点/门岗与来访事由，支持待审批/已通过/已签到/已完成/已驳回/已过期状态；待审批时访客视角显示取消预约按钮，审批人视角显示驳回与同意按钮，已通过时显示出示通行证与签到按钮，其他状态显示查看详情按钮，常用于企业/园区访客预约、访客审批与门岗通行记录。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-visitor-card
    visitor-name="张三"
    company="示例科技有限公司"
    phone="138****0001"
    visit-no="FK202612250001"
    host="李四"
    visit-time="2026-12-26 10:00"
    location="总部大楼 · 东门"
    purpose="商务洽谈"
    status="pending"
    @onCancel="onCancel"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onCancel = () => console.log('cancel')
const onCopy = (no) => console.log('copy', no)
const onClick = () => console.log('click')
</script>
```

company 为空时不显示访客单位；phone、host、visitTime 与 location 为空时分别不显示对应行；visitNo 为空时不显示访客单号与复制按钮；purpose 为空时不显示来访事由，事由最多显示 2 行，超出部分省略。

待审批且为访客视角（isApprover 为 false）时，点击取消预约按钮触发 onCancel；待审批且为审批人视角（isApprover 为 true）时，点击同意按钮触发 onApprove，点击驳回按钮触发 onReject；已通过时点击出示通行证按钮触发 onShowPass，点击签到按钮触发 onCheckIn；其他状态点击查看详情按钮触发 onDetail，参数为当前状态。这些按钮的点击都不会触发 onClick；点击卡片其他区域触发 onClick。

## 复制访客单号

点击复制按钮通过 `uni.setClipboardData` 复制访客单号，复制成功后触发 onCopy，参数为访客单号；复制按钮的点击不会触发 onClick。isCopyable 为 false 时不显示复制按钮，可通过 copyText 自定义复制按钮文案。isDisabled 为 true 时不显示复制按钮，调用 expose 的 copy 也不会复制。

## 审批人视角

```vue
<template>
  <see-visitor-card
    visitor-name="陈七"
    company="未来设计工作室"
    visit-no="FK202612250002"
    host="李四"
    visit-time="2026-12-26 15:00"
    location="总部大楼 · 东门"
    purpose="方案评审"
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

isApprover 只影响待审批状态的按钮；已通过状态下两种视角都显示“出示通行证”与“签到”按钮，已签到、已完成、已驳回与已过期状态下两种视角都显示“查看详情”按钮。

## 已通过

```vue
<template>
  <see-visitor-card
    visitor-name="王五"
    company="园区合作伙伴"
    visit-no="FK202612250003"
    host="赵六"
    visit-time="2026-12-25 14:00"
    location="研发中心 · 南门"
    purpose="设备交付"
    status="approved"
    @onShowPass="onShowPass"
    @onCheckIn="onCheckIn"
  />
</template>

<script setup>
const onShowPass = () => console.log('show pass')
const onCheckIn = () => console.log('check in')
</script>
```

expose 的 showPass 与 checkIn 仅在 approved 状态且未禁用时分别触发 onShowPass 与 onCheckIn，其他情况下调用不会触发事件。

## 状态

```vue
<template>
  <see-visitor-card visitor-name="孙八" visit-no="FK202612250004" host="赵六" status="checkedIn" @onDetail="onDetail" />
  <see-visitor-card visitor-name="周九" visit-no="FK202612250005" host="李四" status="completed" @onDetail="onDetail" />
  <see-visitor-card visitor-name="吴十" visit-no="FK202612250006" host="李四" status="rejected" @onDetail="onDetail" />
  <see-visitor-card visitor-name="郑一" visit-no="FK202612250007" host="赵六" status="expired" @onDetail="onDetail" />
</template>

<script setup>
const onDetail = (status) => console.log('detail', status)
</script>
```

状态标签按状态显示：pending 为“待审批”，approved 为“已通过”，checkedIn 为“已签到”，completed 为“已完成”，rejected 为“已驳回”，expired 为“已过期”。pending 状态在访客视角显示“取消预约”按钮，在审批人视角显示“驳回”与“同意”按钮；approved 状态显示“出示通行证”与“签到”按钮；checkedIn、completed、rejected 与 expired 状态显示“查看详情”按钮。非法的 status 回退为 pending。可通过 cancelText、approveText、rejectText、passText、checkInText 与 detailText 自定义按钮文案。

expose 的 cancel 仅在 pending 状态、访客视角且未禁用时触发 onCancel；expose 的 approve 与 reject 仅在 pending 状态、审批人视角且未禁用时分别触发 onApprove 与 onReject，其他情况下调用不会触发事件。

## 隐藏按钮与禁用

```vue
<template>
  <see-visitor-card visitor-name="张三" visit-no="FK202612250008" host="李四" status="pending" :is-show-actions="false" />
  <see-visitor-card visitor-name="张三" visit-no="FK202612250008" host="李四" status="pending" is-disabled />
</template>
```

isShowActions 为 false 时不显示操作按钮区域。isDisabled 为 true 时操作按钮置灰且点击不触发事件，点击卡片也不触发 onClick，复制按钮不显示。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `visitorName` | `string` | `''` | 访客姓名 |
| `company` | `string` | `''` | 访客单位；为空时不显示 |
| `phone` | `string` | `''` | 访客电话；为空时不显示 |
| `visitNo` | `string` | `''` | 访客单号/通行码；为空时不显示 |
| `host` | `string` | `''` | 被访人；为空时不显示 |
| `visitTime` | `string` | `''` | 来访时间文案；为空时不显示 |
| `location` | `string` | `''` | 来访地点/门岗；为空时不显示 |
| `purpose` | `string` | `''` | 来访事由；为空时不显示；最多显示 2 行，超出省略 |
| `status` | `'pending' \| 'approved' \| 'checkedIn' \| 'completed' \| 'rejected' \| 'expired'` | `'pending'` | 状态；非法值回退为 pending |
| `isApprover` | `boolean` | `false` | 是否为审批人视角；待审批时显示驳回与同意按钮，否则显示取消预约按钮 |
| `cancelText` | `string` | `''` | 自定义取消预约按钮文案；为空时使用内置文案 |
| `approveText` | `string` | `''` | 自定义同意按钮文案；为空时使用内置文案 |
| `rejectText` | `string` | `''` | 自定义驳回按钮文案；为空时使用内置文案 |
| `passText` | `string` | `''` | 自定义出示通行证按钮文案；为空时使用内置文案 |
| `checkInText` | `string` | `''` | 自定义签到按钮文案；为空时使用内置文案 |
| `detailText` | `string` | `''` | 自定义查看详情按钮文案；为空时使用内置文案 |
| `copyText` | `string` | `''` | 自定义复制按钮文案；为空时使用内置文案 |
| `isCopyable` | `boolean` | `true` | 是否显示复制访客单号按钮 |
| `isShowActions` | `boolean` | `true` | 是否显示操作按钮（待审批时访客为取消预约、审批人为驳回与同意，已通过为出示通行证与签到，其他状态为查看详情） |
| `isDisabled` | `boolean` | `false` | 是否禁用点击、复制与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由“访客”、访客姓名、访客单号与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onCancel` | - | 待审批且为访客视角时点击取消预约按钮（不会触发 onClick；禁用时不触发） |
| `onApprove` | - | 待审批且为审批人视角时点击同意按钮（不会触发 onClick；禁用时不触发） |
| `onReject` | - | 待审批且为审批人视角时点击驳回按钮（不会触发 onClick；禁用时不触发） |
| `onShowPass` | - | 已通过时点击出示通行证按钮（不会触发 onClick；禁用时不触发） |
| `onCheckIn` | - | 已通过时点击签到按钮（不会触发 onClick；禁用时不触发） |
| `onDetail` | `status: VisitorCardStatus` | 已签到、已完成、已驳回或已过期时点击查看详情按钮（不会触发 onClick；禁用时不触发） |
| `onCopy` | `visitNo: string` | 复制访客单号成功后触发（不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `VisitorCardStatus` | 当前状态（非法值回退为 pending） |
| `cancel` | `() => void` | 取消预约（仅 pending 状态、访客视角且未禁用时触发 onCancel） |
| `approve` | `() => void` | 同意（仅 pending 状态、审批人视角且未禁用时触发 onApprove） |
| `reject` | `() => void` | 驳回（仅 pending 状态、审批人视角且未禁用时触发 onReject） |
| `showPass` | `() => void` | 出示通行证（仅 approved 状态且未禁用时触发 onShowPass） |
| `checkIn` | `() => void` | 签到（仅 approved 状态且未禁用时触发 onCheckIn） |
| `copy` | `() => void` | 复制访客单号（禁用或不可复制时不执行） |
