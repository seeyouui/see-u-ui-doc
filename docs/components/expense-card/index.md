---
layout: doc
outline: deep
title: ExpenseCard 报销卡片
titleTemplate: SeeYouUI - ExpenseCard 报销卡片
description: SeeYouUI 组件库 seeExpenseCard 报销卡片组件
iframeSrc: /pages/seeExpenseCard/index
---

# ExpenseCard 报销卡片

报销卡片：展示报销标题、报销单号（可复制）、申请人、费用类别、费用日期、报销金额（货币符号与格式化金额）、明细条数与备注，支持草稿/审批中/已通过/已驳回/已打款状态；草稿时显示编辑与提交按钮，已驳回时显示查看详情与编辑按钮，其他状态显示查看详情按钮，常用于企业 OA 报销、费用申请与财务审核列表。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-expense-card
    title="上海出差报销"
    expense-no="BX202612250001"
    applicant="张三"
    category="差旅费"
    date="2026-12-25"
    :amount="3280.5"
    :item-count="4"
    note="往返高铁与两晚住宿"
    status="draft"
    @onSubmit="onSubmit"
    @onEdit="onEdit"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onSubmit = () => console.log('submit')
const onEdit = (status) => console.log('edit', status)
const onCopy = (no) => console.log('copy', no)
const onClick = () => console.log('click')
</script>
```

expenseNo 为空时不显示报销单号与复制按钮；applicant、category 与 date 为空时分别不显示申请人、费用类别与费用日期，三者都不显示时不显示信息区。报销金额始终显示，并带千分位分隔符。currency 为空字符串时只显示金额数字。itemCount 规范化后为 0 时不显示明细条数。note 为空时不显示备注；备注最多显示 2 行，超出部分省略。

草稿状态点击编辑按钮触发 onEdit，点击提交按钮触发 onSubmit；已驳回状态点击查看详情按钮触发 onDetail，点击编辑按钮触发 onEdit；其他状态点击查看详情按钮触发 onDetail。onEdit 与 onDetail 的参数为当前状态。这些按钮的点击都不会触发 onClick；点击卡片其他区域触发 onClick。

## 复制报销单号

点击复制按钮通过 `uni.setClipboardData` 复制报销单号，复制成功后触发 onCopy，参数为报销单号；复制按钮的点击不会触发 onClick。isCopyable 为 false 时不显示复制按钮，可通过 copyText 自定义复制按钮文案。isDisabled 为 true 时不显示复制按钮，调用 expose 的 copy 也不会复制。

## 金额与明细条数规则

- amount 会先转成数字；负数按 0 处理，无法转成有限数字（如 NaN、Infinity）时按 0 处理。
- decimals 会先转成数字，再向下取整并限制在 0-4 之间；无法转成有限数字时按 2 处理。金额按 decimals 位小数四舍五入显示，整数部分每三位添加一个逗号。
- itemCount 会先转成数字并向下取整；负数、无法转成有限数字或小于 1 时不显示明细条数。

## 状态

```vue
<template>
  <see-expense-card title="客户招待报销" expense-no="BX202612250002" applicant="李四" :amount="12600" status="pending" @onDetail="onDetail" />
  <see-expense-card title="办公用品采购" expense-no="BX202612250003" applicant="王五" :amount="560" status="approved" @onDetail="onDetail" />
  <see-expense-card title="团建活动报销" expense-no="BX202612250004" applicant="赵六" :amount="2400" status="rejected" @onEdit="onEdit" @onDetail="onDetail" />
  <see-expense-card title="培训费报销" expense-no="BX202612250005" applicant="张三" :amount="1800" status="paid" @onDetail="onDetail" />
</template>

<script setup>
const onEdit = (status) => console.log('edit', status)
const onDetail = (status) => console.log('detail', status)
</script>
```

状态标签按状态显示：draft 为“草稿”，pending 为“审批中”，approved 为“已通过”，rejected 为“已驳回”，paid 为“已打款”。draft 状态显示“编辑”与“提交”按钮，rejected 状态显示“查看详情”与“编辑”按钮，pending、approved 与 paid 状态显示“查看详情”按钮。非法的 status 回退为 draft。可通过 submitText、editText 与 detailText 自定义按钮文案。

expose 的 submit 仅在 draft 状态且未禁用时触发 onSubmit；expose 的 edit 仅在 draft 或 rejected 状态且未禁用时触发 onEdit，其他状态下调用不会触发事件。

## 隐藏按钮与禁用

```vue
<template>
  <see-expense-card title="通讯费报销" expense-no="BX202612250006" :amount="199" status="draft" :is-show-actions="false" />
  <see-expense-card title="通讯费报销" expense-no="BX202612250006" :amount="199" status="draft" is-disabled />
</template>
```

isShowActions 为 false 时不显示操作按钮区域。isDisabled 为 true 时操作按钮置灰且点击不触发事件，点击卡片也不触发 onClick，复制按钮不显示。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | `string` | `''` | 报销标题 |
| `expenseNo` | `string` | `''` | 报销单号；为空时不显示 |
| `applicant` | `string` | `''` | 申请人；为空时不显示 |
| `category` | `string` | `''` | 费用类别；为空时不显示 |
| `date` | `string` | `''` | 费用日期文案；为空时不显示 |
| `amount` | `number \| string` | `0` | 报销金额。负数按 0 处理；无法转成有限数字时按 0 处理；按 decimals 位小数显示并添加千分位 |
| `decimals` | `number \| string` | `2` | 金额小数位数。向下取整并限制在 0-4；无法转成有限数字时按 2 处理 |
| `currency` | `string` | `'¥'` | 货币符号 |
| `itemCount` | `number \| string` | `0` | 明细条数。向下取整；负数与无法转成有限数字时按 0 处理；为 0 时不显示 |
| `note` | `string` | `''` | 备注；为空时不显示；最多显示 2 行，超出省略 |
| `status` | `'draft' \| 'pending' \| 'approved' \| 'rejected' \| 'paid'` | `'draft'` | 状态；非法值回退为 draft |
| `submitText` | `string` | `''` | 自定义提交按钮文案；为空时使用内置文案 |
| `editText` | `string` | `''` | 自定义编辑按钮文案；为空时使用内置文案 |
| `detailText` | `string` | `''` | 自定义查看详情按钮文案；为空时使用内置文案 |
| `copyText` | `string` | `''` | 自定义复制按钮文案；为空时使用内置文案 |
| `isCopyable` | `boolean` | `true` | 是否显示复制报销单号按钮 |
| `isShowActions` | `boolean` | `true` | 是否显示操作按钮（草稿为编辑与提交，已驳回为查看详情与编辑，其他状态为查看详情） |
| `isDisabled` | `boolean` | `false` | 是否禁用点击、复制与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由“报销”、报销标题、报销单号与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onSubmit` | - | 草稿状态点击提交按钮（不会触发 onClick；禁用时不触发） |
| `onEdit` | `status: ExpenseCardStatus` | 草稿或已驳回状态点击编辑按钮（不会触发 onClick；禁用时不触发） |
| `onDetail` | `status: ExpenseCardStatus` | 点击查看详情按钮（不会触发 onClick；禁用时不触发） |
| `onCopy` | `expenseNo: string` | 复制报销单号成功后触发（不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `ExpenseCardStatus` | 当前状态（非法值回退为 draft） |
| `amount` | `number` | 规范化后的金额 |
| `submit` | `() => void` | 提交（仅 draft 状态且未禁用时触发 onSubmit） |
| `edit` | `() => void` | 编辑（仅 draft 或 rejected 状态且未禁用时触发 onEdit） |
| `copy` | `() => void` | 复制报销单号（禁用或不可复制时不执行） |
