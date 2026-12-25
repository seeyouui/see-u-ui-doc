---
layout: doc
outline: deep
title: RentCard 租赁卡片
titleTemplate: SeeYouUI - RentCard 租赁卡片
description: SeeYouUI 组件库 seeRentCard 租赁卡片组件
iframeSrc: /pages/seeRentCard/index
---

# RentCard 租赁卡片

租赁卡片：展示房源/单元标题、合同编号（可复制）、房东/经纪人、月租金与货币、租期、下次应付日与地址，支持履约中/即将到期/已逾期/续租中/已结束状态；即将到期与已逾期显示查看详情与缴纳租金按钮，履约中与续租中显示查看详情与续租按钮，已结束显示查看详情按钮，常用于公寓、房屋租赁与租约列表。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-rent-card
    title="阳光花园 3 栋 1202"
    contract-no="HT2026120001"
    landlord="王先生"
    :rent="6800"
    period="2026-01-01 至 2026-12-31"
    due-date="2027-01-01"
    address="科技园南路 88 号"
    status="active"
    @onRenew="onRenew"
    @onDetail="onDetail"
    @onCopy="onCopy"
    @onClick="onClick"
  />
</template>

<script setup>
const onRenew = (status) => console.log('renew', status)
const onDetail = (status) => console.log('detail', status)
const onCopy = (code) => console.log('copy', code)
const onClick = () => console.log('click')
</script>
```

contractNo 为空时不显示合同编号与复制按钮；landlord 与 address 都为空时不显示房东与地址行；period 与 dueDate 都为空时不显示租期与下次应付行。

rent 支持数字或数字字符串：保留 decimals 位小数，负数按 0 处理，非有限数字按 0 处理。decimals 向下取整并限制在 0-4，非有限数字按 2 处理。currency 默认为 ¥，为空时不显示货币符号。

履约中或续租中时，点击查看详情按钮触发 onDetail，点击续租按钮触发 onRenew；即将到期或已逾期时，点击查看详情按钮触发 onDetail，点击缴纳租金按钮触发 onPay；已结束时，点击查看详情按钮触发 onDetail。这些事件的参数都为当前状态，按钮的点击都不会触发 onClick；点击卡片其他区域触发 onClick。

## 复制合同编号

点击复制按钮通过 `uni.setClipboardData` 复制合同编号，复制成功后触发 onCopy，参数为合同编号；复制按钮的点击不会触发 onClick。isCopyable 为 false 时不显示复制按钮，可通过 copyText 自定义复制按钮文案。isDisabled 为 true 时不显示复制按钮，调用 expose 的 copy 也不会复制。

## 状态

```vue
<template>
  <see-rent-card title="阳光花园 3 栋 1202" contract-no="HT2026120001" :rent="6800" due-date="2026-12-28" status="dueSoon" @onPay="onPay" @onDetail="onDetail" />
  <see-rent-card title="海岸城公寓 8 栋 602" contract-no="HT2026110088" rent="5200.5" due-date="2026-12-01" status="overdue" @onPay="onPay" @onDetail="onDetail" />
  <see-rent-card title="阳光花园 3 栋 1202" contract-no="HT2026120001" :rent="6800" status="renewing" @onRenew="onRenew" @onDetail="onDetail" />
  <see-rent-card title="前海公寓 2 栋 301" contract-no="HT2025010012" :rent="4500" status="ended" @onDetail="onDetail" />
</template>

<script setup>
const onPay = (status) => console.log('pay', status)
const onRenew = (status) => console.log('renew', status)
const onDetail = (status) => console.log('detail', status)
</script>
```

状态标签按状态显示：active 为“履约中”，dueSoon 为“即将到期”，overdue 为“已逾期”，renewing 为“续租中”，ended 为“已结束”。dueSoon 与 overdue 状态显示“查看详情”与“缴纳租金”按钮；active 与 renewing 状态显示“查看详情”与“续租”按钮；ended 状态显示“查看详情”按钮。非法的 status 回退为 active。可通过 payText、renewText 与 detailText 自定义按钮文案。

expose 的 pay 仅在 dueSoon 或 overdue 状态且未禁用时触发 onPay；expose 的 renew 仅在 active 或 renewing 状态且未禁用时触发 onRenew；expose 的 detail 在未禁用时触发 onDetail，禁用时调用不会触发事件。

## 隐藏按钮与禁用

```vue
<template>
  <see-rent-card title="阳光花园 3 栋 1202" contract-no="HT2026120001" status="active" :is-show-actions="false" />
  <see-rent-card title="阳光花园 3 栋 1202" contract-no="HT2026120001" status="dueSoon" is-disabled />
</template>
```

isShowActions 为 false 时不显示操作按钮区域。isDisabled 为 true 时操作按钮置灰且点击不触发事件，点击卡片也不触发 onClick，复制按钮不显示。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | `string` | `''` | 房源 / 单元标题 |
| `contractNo` | `string` | `''` | 合同编号；为空时不显示 |
| `landlord` | `string` | `''` | 房东 / 经纪人；为空时不显示 |
| `rent` | `number \| string` | `0` | 月租金；保留 decimals 位小数，负数按 0 处理，非有限数字按 0 处理 |
| `decimals` | `number \| string` | `2` | 金额小数位数；向下取整并限制在 0-4，非有限数字按 2 处理 |
| `currency` | `string` | `'¥'` | 货币符号；为空时不显示 |
| `period` | `string` | `''` | 租期文案；为空时不显示 |
| `dueDate` | `string` | `''` | 下次应付日文案；为空时不显示 |
| `address` | `string` | `''` | 地址；为空时不显示 |
| `status` | `'active' \| 'dueSoon' \| 'overdue' \| 'renewing' \| 'ended'` | `'active'` | 状态；非法值回退为 active |
| `payText` | `string` | `''` | 自定义缴纳租金按钮文案；为空时使用内置文案 |
| `renewText` | `string` | `''` | 自定义续租按钮文案；为空时使用内置文案 |
| `detailText` | `string` | `''` | 自定义查看详情按钮文案；为空时使用内置文案 |
| `copyText` | `string` | `''` | 自定义复制按钮文案；为空时使用内置文案 |
| `isCopyable` | `boolean` | `true` | 是否显示复制合同编号按钮 |
| `isShowActions` | `boolean` | `true` | 是否显示操作按钮（即将到期与已逾期为查看详情与缴纳租金，履约中与续租中为查看详情与续租，已结束为查看详情） |
| `isDisabled` | `boolean` | `false` | 是否禁用点击、复制与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由“租赁卡片”、标题、合同编号与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onPay` | `status: RentCardStatus` | 即将到期或已逾期时点击缴纳租金按钮（不会触发 onClick；禁用时不触发） |
| `onRenew` | `status: RentCardStatus` | 履约中或续租中时点击续租按钮（不会触发 onClick；禁用时不触发） |
| `onDetail` | `status: RentCardStatus` | 点击查看详情按钮（不会触发 onClick；禁用时不触发） |
| `onCopy` | `contractNo: string` | 复制合同编号成功后触发（不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `RentCardStatus` | 当前状态（非法值回退为 active） |
| `rent` | `number` | 规范化后的月租金 |
| `rentText` | `string` | 格式化后的月租金文本（不含货币符号） |
| `pay` | `() => void` | 缴纳租金（仅 dueSoon 或 overdue 状态且未禁用时触发 onPay） |
| `renew` | `() => void` | 续租（仅 active 或 renewing 状态且未禁用时触发 onRenew） |
| `detail` | `() => void` | 查看详情（未禁用时触发 onDetail） |
| `copy` | `() => void` | 复制合同编号（禁用或不可复制时不执行） |
