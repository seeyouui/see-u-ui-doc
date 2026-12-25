---
layout: doc
outline: deep
title: ContractCard 合同卡片
titleTemplate: SeeYouUI - ContractCard 合同卡片
description: SeeYouUI 组件库 seeContractCard 合同卡片组件
iframeSrc: /pages/seeContractCard/index
---

# ContractCard 合同卡片

合同卡片：展示合同名称、合同编号（可复制）、签约方、合同起止日期、合同金额与签署进度，支持草稿/待签署/生效中/已到期/已终止状态与操作按钮，常用于电子合同、签约管理与 SaaS 合同列表。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-contract-card
    name="软件服务合同"
    contract-no="HT202612250001"
    party="上海示例科技有限公司"
    start-date="2026-01-01"
    end-date="2026-12-31"
    :amount="12800"
    status="active"
    @onAction="onAction"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onAction = (status) => console.log('action', status)
const onCopy = (no) => console.log('copy', no)
const onClick = () => console.log('click')
</script>
```

contractNo 为空时不显示合同编号与复制按钮；party 为空时不显示签约方；startDate 与 endDate 都为空时不显示合同期限，只有其中一个时另一个位置留空，显示为“开始 ~ 结束”。合同金额规范化后为 0 时不显示金额；currency 为空字符串时只显示金额数字。party、合同期限与金额都不显示时，不显示信息区。

点击操作按钮触发 onAction，参数为当前状态（非法状态回退为 draft），且不会触发 onClick；点击卡片其他区域触发 onClick。

## 复制合同编号

点击复制按钮通过 `uni.setClipboardData` 复制合同编号，复制成功后触发 onCopy，参数为合同编号；复制按钮的点击不会触发 onClick。isCopyable 为 false 时不显示复制按钮，可通过 copyText 自定义复制按钮文案。isDisabled 为 true 时不显示复制按钮，调用 expose 的 copy 也不会复制。

## 金额与签署进度规则

- amount 会先转成数字；负数按 0 处理，无法转成有限数字（如 NaN、Infinity）时按 0 处理。
- decimals 会先转成数字，再向下取整并限制在 0-4 之间；无法转成有限数字时按 2 处理。金额按 decimals 位小数四舍五入显示。
- signProgress 会先转成数字，再向下取整并限制在 0-100 之间；无法转成有限数字时按 0 处理。
- 签署进度条与“签署进度 N%”仅在 status 为 pending 时显示。

## 状态

```vue
<template>
  <see-contract-card name="采购框架协议" contract-no="HT202612250002" :amount="5600.5" />
  <see-contract-card name="房屋租赁合同" contract-no="HT202612250003" :amount="36000" :sign-progress="50" status="pending" />
  <see-contract-card name="设备维保合同" contract-no="HT202512250004" :amount="9800" status="expired" />
  <see-contract-card name="广告投放合同" contract-no="HT202512250005" :amount="20000" status="terminated" />
</template>
```

状态标签按状态显示：draft 为“草稿”，pending 为“待签署”，active 为“生效中”，expired 为“已到期”，terminated 为“已终止”。操作按钮文案：draft 为“继续编辑”，pending 为“去签署”，active 为“查看合同”，expired 为“续签”，terminated 为“查看详情”。非法的 status 回退为 draft。可通过 buttonText 自定义按钮文案。

## 隐藏按钮与禁用

```vue
<template>
  <see-contract-card name="保密协议" contract-no="HT202612250006" status="active" :is-show-button="false" />
  <see-contract-card name="保密协议" contract-no="HT202612250006" status="active" is-disabled />
</template>
```

isDisabled 为 true 时操作按钮置灰且点击不触发 onAction，点击卡片也不触发 onClick，复制按钮不显示。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `name` | `string` | `''` | 合同名称 |
| `contractNo` | `string` | `''` | 合同编号；为空时不显示 |
| `party` | `string` | `''` | 签约方；为空时不显示 |
| `startDate` | `string` | `''` | 合同开始日期文案 |
| `endDate` | `string` | `''` | 合同结束日期文案 |
| `amount` | `number \| string` | `0` | 合同金额。负数按 0 处理；无法转成有限数字时按 0 处理；规范化后为 0 时不显示 |
| `decimals` | `number \| string` | `2` | 金额小数位数。向下取整并限制在 0-4；无法转成有限数字时按 2 处理 |
| `currency` | `string` | `'¥'` | 货币符号 |
| `signProgress` | `number \| string` | `0` | 签署进度。向下取整并限制在 0-100；无法转成有限数字时按 0 处理；仅 pending 状态显示 |
| `status` | `'draft' \| 'pending' \| 'active' \| 'expired' \| 'terminated'` | `'draft'` | 状态；非法值回退为 draft |
| `buttonText` | `string` | `''` | 自定义按钮文案；为空时按状态使用内置文案 |
| `copyText` | `string` | `''` | 自定义复制按钮文案；为空时使用内置文案 |
| `isCopyable` | `boolean` | `true` | 是否显示复制合同编号按钮 |
| `isShowButton` | `boolean` | `true` | 是否显示操作按钮 |
| `isDisabled` | `boolean` | `false` | 是否禁用点击、复制与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由“合同”、合同名称、合同编号与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onAction` | `status: ContractCardStatus` | 点击操作按钮（不会触发 onClick；禁用时不触发） |
| `onCopy` | `contractNo: string` | 复制合同编号成功后触发（不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `ContractCardStatus` | 当前状态（非法值回退为 draft） |
| `amount` | `number` | 规范化后的合同金额 |
| `signProgress` | `number` | 规范化后的签署进度（0-100 的整数） |
| `copy` | `() => void` | 复制合同编号（禁用或不可复制时不执行） |
