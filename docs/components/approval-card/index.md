---
layout: doc
outline: deep
title: ApprovalCard 审批卡片
titleTemplate: SeeYouUI - ApprovalCard 审批卡片
description: SeeYouUI 组件库 seeApprovalCard 审批卡片组件
iframeSrc: /pages/seeApprovalCard/index
---

# ApprovalCard 审批卡片

审批卡片：展示审批标题、审批单号（可复制）、申请人、申请时间、金额与申请事由，支持待审批/已通过/已驳回/已撤回状态；待审批时显示驳回与同意按钮，其他状态显示查看详情按钮，常用于 OA 审批、费用报销与 SaaS 工作流。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-approval-card
    title="差旅费报销"
    approval-no="SP202612250001"
    applicant="张三"
    apply-time="2026-12-25 10:00"
    :amount="1280.5"
    reason="上海出差交通与住宿费用"
    status="pending"
    @onApprove="onApprove"
    @onReject="onReject"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onApprove = () => console.log('approve')
const onReject = () => console.log('reject')
const onCopy = (no) => console.log('copy', no)
const onClick = () => console.log('click')
</script>
```

approvalNo 为空时不显示审批单号与复制按钮；applicant 为空时不显示申请人；applyTime 为空时不显示申请时间；金额规范化后为 0 时不显示金额；currency 为空字符串时只显示金额数字。申请人、申请时间与金额都不显示时，不显示信息区。reason 为空时不显示事由；事由最多显示 2 行，超出部分省略。

待审批时点击同意按钮触发 onApprove，点击驳回按钮触发 onReject；其他状态点击查看详情按钮触发 onDetail，参数为当前状态。这些按钮的点击都不会触发 onClick；点击卡片其他区域触发 onClick。

## 复制审批单号

点击复制按钮通过 `uni.setClipboardData` 复制审批单号，复制成功后触发 onCopy，参数为审批单号；复制按钮的点击不会触发 onClick。isCopyable 为 false 时不显示复制按钮，可通过 copyText 自定义复制按钮文案。isDisabled 为 true 时不显示复制按钮，调用 expose 的 copy 也不会复制。

## 金额规则

- amount 会先转成数字；负数按 0 处理，无法转成有限数字（如 NaN、Infinity）时按 0 处理。
- decimals 会先转成数字，再向下取整并限制在 0-4 之间；无法转成有限数字时按 2 处理。金额按 decimals 位小数四舍五入显示。

## 状态

```vue
<template>
  <see-approval-card title="采购申请" approval-no="SP202612250002" applicant="李四" :amount="5600" status="approved" @onDetail="onDetail" />
  <see-approval-card title="请假申请" approval-no="SP202612250003" applicant="王五" status="rejected" @onDetail="onDetail" />
  <see-approval-card title="用章申请" approval-no="SP202612250004" applicant="赵六" status="withdrawn" @onDetail="onDetail" />
</template>

<script setup>
const onDetail = (status) => console.log('detail', status)
</script>
```

状态标签按状态显示：pending 为“待审批”，approved 为“已通过”，rejected 为“已驳回”，withdrawn 为“已撤回”。pending 状态显示“驳回”与“同意”按钮，approved、rejected 与 withdrawn 状态显示“查看详情”按钮。非法的 status 回退为 pending。可通过 approveText、rejectText 与 detailText 自定义按钮文案。

expose 的 approve 与 reject 仅在 pending 状态且未禁用时分别触发 onApprove 与 onReject，其他状态下调用不会触发事件。

## 隐藏按钮与禁用

```vue
<template>
  <see-approval-card title="付款申请" approval-no="SP202612250005" :amount="9800" status="pending" :is-show-actions="false" />
  <see-approval-card title="付款申请" approval-no="SP202612250005" :amount="9800" status="pending" is-disabled />
</template>
```

isShowActions 为 false 时不显示操作按钮区域。isDisabled 为 true 时操作按钮置灰且点击不触发事件，点击卡片也不触发 onClick，复制按钮不显示。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | `string` | `''` | 审批标题 |
| `approvalNo` | `string` | `''` | 审批单号；为空时不显示 |
| `applicant` | `string` | `''` | 申请人；为空时不显示 |
| `applyTime` | `string` | `''` | 申请时间文案；为空时不显示 |
| `amount` | `number \| string` | `0` | 金额。负数按 0 处理；无法转成有限数字时按 0 处理；规范化后为 0 时不显示 |
| `decimals` | `number \| string` | `2` | 金额小数位数。向下取整并限制在 0-4；无法转成有限数字时按 2 处理 |
| `currency` | `string` | `'¥'` | 货币符号 |
| `reason` | `string` | `''` | 申请事由；为空时不显示；最多显示 2 行，超出省略 |
| `status` | `'pending' \| 'approved' \| 'rejected' \| 'withdrawn'` | `'pending'` | 状态；非法值回退为 pending |
| `approveText` | `string` | `''` | 自定义同意按钮文案；为空时使用内置文案 |
| `rejectText` | `string` | `''` | 自定义驳回按钮文案；为空时使用内置文案 |
| `detailText` | `string` | `''` | 自定义查看详情按钮文案；为空时使用内置文案 |
| `copyText` | `string` | `''` | 自定义复制按钮文案；为空时使用内置文案 |
| `isCopyable` | `boolean` | `true` | 是否显示复制审批单号按钮 |
| `isShowActions` | `boolean` | `true` | 是否显示操作按钮（待审批时为驳回与同意，其他状态为查看详情） |
| `isDisabled` | `boolean` | `false` | 是否禁用点击、复制与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由“审批”、审批标题、审批单号与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onApprove` | - | 点击同意按钮（不会触发 onClick；禁用时不触发） |
| `onReject` | - | 点击驳回按钮（不会触发 onClick；禁用时不触发） |
| `onDetail` | `status: ApprovalCardStatus` | 点击查看详情按钮（不会触发 onClick；禁用时不触发） |
| `onCopy` | `approvalNo: string` | 复制审批单号成功后触发（不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `ApprovalCardStatus` | 当前状态（非法值回退为 pending） |
| `amount` | `number` | 规范化后的金额 |
| `approve` | `() => void` | 同意（仅 pending 状态且未禁用时触发 onApprove） |
| `reject` | `() => void` | 驳回（仅 pending 状态且未禁用时触发 onReject） |
| `copy` | `() => void` | 复制审批单号（禁用或不可复制时不执行） |
