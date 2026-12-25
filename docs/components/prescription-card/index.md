---
layout: doc
outline: deep
title: PrescriptionCard 处方卡片
titleTemplate: SeeYouUI - PrescriptionCard 处方卡片
description: SeeYouUI 组件库 seePrescriptionCard 处方卡片组件
iframeSrc: /pages/seePrescriptionCard/index
---

# PrescriptionCard 处方卡片

处方卡片：展示处方标题/诊断、处方编号（可复制）、患者姓名、医生与科室、开具/有效期日期、用药摘要与药品数量、费用金额，支持待审核/已审核/已配药/已过期/已驳回状态；已审核显示购药/配药按钮，已配药与已过期显示查看详情与再次开方按钮，待审核与已驳回显示查看详情按钮，常用于互联网医院、电子处方与在线购药列表。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-prescription-card
    title="上呼吸道感染"
    department="呼吸内科"
    prescription-no="RX20261225001"
    patient-name="张三"
    doctor-name="李医生"
    issue-date="2026-12-25"
    expiry-date="2026-12-28"
    medication-summary="阿莫西林胶囊 等"
    :item-count="3"
    :amount="86.5"
    status="approved"
    @onDispense="onDispense"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onDispense = (status) => console.log('dispense', status)
const onCopy = (code) => console.log('copy', code)
const onClick = () => console.log('click')
</script>
```

department 为空时不显示科室；prescriptionNo 为空时不显示处方编号与复制按钮；patientName 为空时不显示患者；doctorName 为空时不显示医生；issueDate 与 expiryDate 都为空时不显示日期行；medicationSummary 与 itemCount 都为空时不显示用药行。

itemCount 支持数字或字符串：非负有限数字或数字字符串向下取整并显示为“共 N 种”（英文为“N items”），非数字字符串原样显示，为空、负数或非有限数字时不显示药品数量。

amount 支持数字或字符串：非负有限数字或数字字符串保留两位小数并加上 currency（默认 ¥），非数字字符串原样显示，为空、负数或非有限数字时不显示金额。

已审核时，点击购药/配药按钮触发 onDispense；已配药或已过期时，点击查看详情按钮触发 onDetail，点击再次开方按钮触发 onReorder；待审核或已驳回时，点击查看详情按钮触发 onDetail。这些事件的参数都为当前状态，按钮的点击都不会触发 onClick；点击卡片其他区域触发 onClick。

## 复制处方编号

点击复制按钮通过 `uni.setClipboardData` 复制处方编号，复制成功后触发 onCopy，参数为处方编号；复制按钮的点击不会触发 onClick。isCopyable 为 false 时不显示复制按钮，可通过 copyText 自定义复制按钮文案。isDisabled 为 true 时不显示复制按钮，调用 expose 的 copy 也不会复制。

## 状态

```vue
<template>
  <see-prescription-card title="慢性胃炎" department="消化内科" prescription-no="RX20261225002" status="pending" @onDetail="onDetail" />
  <see-prescription-card title="过敏性鼻炎" department="耳鼻喉科" prescription-no="RX20261224005" status="rejected" @onDetail="onDetail" />
  <see-prescription-card title="高血压复诊" department="心血管内科" prescription-no="RX20261220008" status="dispensed" @onDetail="onDetail" @onReorder="onReorder" />
  <see-prescription-card title="急性支气管炎" department="呼吸内科" prescription-no="RX20261210003" status="expired" @onDetail="onDetail" @onReorder="onReorder" />
</template>

<script setup>
const onDetail = (status) => console.log('detail', status)
const onReorder = (status) => console.log('reorder', status)
</script>
```

状态标签按状态显示：pending 为“待审核”，approved 为“已审核”，dispensed 为“已配药”，expired 为“已过期”，rejected 为“已驳回”。approved 状态显示“购药/配药”按钮；dispensed 与 expired 状态显示“查看详情”与“再次开方”按钮；pending 与 rejected 状态显示“查看详情”按钮。非法的 status 回退为 pending。可通过 dispenseText、reorderText 与 detailText 自定义按钮文案。

expose 的 dispense 仅在 approved 状态且未禁用时触发 onDispense；expose 的 reorder 仅在 dispensed 或 expired 状态且未禁用时触发 onReorder；expose 的 detail 仅在 pending、dispensed、expired 或 rejected 状态且未禁用时触发 onDetail，其他情况下调用不会触发事件。

## 隐藏按钮与禁用

```vue
<template>
  <see-prescription-card title="上呼吸道感染" prescription-no="RX20261225001" status="approved" :is-show-actions="false" />
  <see-prescription-card title="上呼吸道感染" prescription-no="RX20261225001" status="approved" is-disabled />
</template>
```

isShowActions 为 false 时不显示操作按钮区域。isDisabled 为 true 时操作按钮置灰且点击不触发事件，点击卡片也不触发 onClick，复制按钮不显示。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | `string` | `''` | 处方标题 / 诊断 |
| `department` | `string` | `''` | 科室；为空时不显示 |
| `prescriptionNo` | `string` | `''` | 处方编号；为空时不显示 |
| `patientName` | `string` | `''` | 患者姓名；为空时不显示 |
| `doctorName` | `string` | `''` | 医生姓名；为空时不显示 |
| `issueDate` | `string` | `''` | 开具日期文案；与有效期为空时不显示该行 |
| `expiryDate` | `string` | `''` | 有效期日期文案；与开具日期为空时不显示该行 |
| `medicationSummary` | `string` | `''` | 用药摘要；与药品数量为空时不显示用药行 |
| `itemCount` | `number \| string` | `''` | 药品数量；非负有限数字或数字字符串向下取整并显示为“共 N 种”，非数字字符串原样显示，为空、负数或非有限数字不显示 |
| `amount` | `number \| string` | `''` | 费用金额；非负有限数字或数字字符串保留两位小数并加货币符号，非数字字符串原样显示，为空、负数或非有限数字不显示 |
| `currency` | `string` | `'¥'` | 货币符号（费用金额为数字时使用） |
| `status` | `'pending' \| 'approved' \| 'dispensed' \| 'expired' \| 'rejected'` | `'pending'` | 状态；非法值回退为 pending |
| `dispenseText` | `string` | `''` | 自定义购药/配药按钮文案；为空时使用内置文案 |
| `reorderText` | `string` | `''` | 自定义再次开方按钮文案；为空时使用内置文案 |
| `detailText` | `string` | `''` | 自定义查看详情按钮文案；为空时使用内置文案 |
| `copyText` | `string` | `''` | 自定义复制按钮文案；为空时使用内置文案 |
| `isCopyable` | `boolean` | `true` | 是否显示复制处方编号按钮 |
| `isShowActions` | `boolean` | `true` | 是否显示操作按钮（已审核为购药/配药，已配药与已过期为查看详情与再次开方，待审核与已驳回为查看详情） |
| `isDisabled` | `boolean` | `false` | 是否禁用点击、复制与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由“处方”、标题、处方编号与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onDispense` | `status: PrescriptionCardStatus` | 已审核时点击购药/配药按钮（不会触发 onClick；禁用时不触发） |
| `onReorder` | `status: PrescriptionCardStatus` | 已配药或已过期时点击再次开方按钮（不会触发 onClick；禁用时不触发） |
| `onDetail` | `status: PrescriptionCardStatus` | 待审核、已配药、已过期或已驳回时点击查看详情按钮（不会触发 onClick；禁用时不触发） |
| `onCopy` | `prescriptionNo: string` | 复制处方编号成功后触发（不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `PrescriptionCardStatus` | 当前状态（非法值回退为 pending） |
| `dispense` | `() => void` | 购药/配药（仅 approved 状态且未禁用时触发 onDispense） |
| `reorder` | `() => void` | 再次开方（仅 dispensed 或 expired 状态且未禁用时触发 onReorder） |
| `detail` | `() => void` | 查看详情（仅 pending、dispensed、expired 或 rejected 状态且未禁用时触发 onDetail） |
| `copy` | `() => void` | 复制处方编号（禁用或不可复制时不执行） |
