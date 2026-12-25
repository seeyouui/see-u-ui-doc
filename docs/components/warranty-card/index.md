---
layout: doc
outline: deep
title: WarrantyCard 保修卡
titleTemplate: SeeYouUI - WarrantyCard 保修卡
description: SeeYouUI 组件库 seeWarrantyCard 保修卡组件
iframeSrc: /pages/seeWarrantyCard/index
---

# WarrantyCard 保修卡

保修卡：展示商品图片、名称、保修单号（可复制）、保修起止日期、剩余天数、保修进度与保障范围，支持保障中/即将到期/已过期/售后中状态与操作按钮，常用于售后服务、电子保修卡与延保服务列表。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-warranty-card
    name="See 智能手表 S2"
    warranty-no="WR202612250001"
    start-date="2026-01-01"
    end-date="2027-12-31"
    :remaining-days="371"
    :total-days="730"
    coverage="整机保修，非人为损坏免费维修"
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

image 为空时不显示商品图片；warrantyNo 为空时不显示保修单号与复制按钮；coverage 为空时不显示保障范围。startDate 与 endDate 都为空时不显示日期行。

点击操作按钮触发 onAction，参数为当前状态（非法状态回退为 active），且不会触发 onClick；点击卡片其他区域触发 onClick。

## 复制保修单号

点击复制按钮通过 `uni.setClipboardData` 复制保修单号，复制成功后触发 onCopy，参数为保修单号；复制按钮的点击不会触发 onClick。isCopyable 为 false 时不显示复制按钮，可通过 copyText 自定义复制按钮文案。isDisabled 为 true 时不显示复制按钮，调用 expose 的 copy 也不会复制。

## 数值与进度规则

- remainingDays 与 totalDays 会先转成数字，再向下取整并限制为不小于 0；无法转成有限数字（如 NaN、Infinity）时按 0 处理。
- totalDays 大于 0 且 remainingDays 大于 totalDays 时，remainingDays 按 totalDays 处理；totalDays 为 0 时不限制 remainingDays。
- 进度条表示已使用的比例：`(总天数 - 剩余天数) / 总天数`，四舍五入为 0-100 的整数百分比。
- totalDays 规范化后为 0 时不显示进度条与剩余天数。

## 状态

```vue
<template>
  <see-warranty-card name="See 蓝牙耳机" warranty-no="WR202612250002" end-date="2027-01-10" :remaining-days="16" :total-days="365" status="expiring" />
  <see-warranty-card name="See 平板电脑" warranty-no="WR202512250003" end-date="2026-06-01" :remaining-days="0" :total-days="365" status="expired" />
  <see-warranty-card name="See 笔记本电脑" warranty-no="WR202612250004" end-date="2028-03-01" :remaining-days="430" :total-days="730" status="claimed" />
</template>
```

状态标签按状态显示：active 为“保障中”，expiring 为“即将到期”，expired 为“已过期”，claimed 为“售后中”。操作按钮文案：active 为“申请售后”，expiring 为“申请续保”，expired 为“重新购买”，claimed 为“查看进度”。非法的 status 回退为 active。可通过 buttonText 自定义按钮文案。

## 隐藏按钮与禁用

```vue
<template>
  <see-warranty-card name="See 音箱" :remaining-days="100" :total-days="365" :is-show-button="false" />
  <see-warranty-card name="See 音箱" warranty-no="WR202612250005" :remaining-days="100" :total-days="365" is-disabled />
</template>
```

isDisabled 为 true 时操作按钮置灰且点击不触发 onAction，点击卡片也不触发 onClick，复制按钮不显示。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `name` | `string` | `''` | 商品名称 |
| `image` | `string` | `''` | 商品图片地址；为空时不显示 |
| `warrantyNo` | `string` | `''` | 保修单号；为空时不显示 |
| `startDate` | `string` | `''` | 保修开始日期文案 |
| `endDate` | `string` | `''` | 保修结束日期文案 |
| `remainingDays` | `number \| string` | `0` | 剩余天数。向下取整并限制为不小于 0；无法转成有限数字时按 0 处理；totalDays 大于 0 且超过 totalDays 时按 totalDays 处理 |
| `totalDays` | `number \| string` | `0` | 保修总天数。向下取整并限制为不小于 0；无法转成有限数字时按 0 处理；为 0 时不显示进度条 |
| `coverage` | `string` | `''` | 保障范围说明；为空时不显示 |
| `status` | `'active' \| 'expiring' \| 'expired' \| 'claimed'` | `'active'` | 状态；非法值回退为 active |
| `buttonText` | `string` | `''` | 自定义按钮文案；为空时按状态使用内置文案 |
| `copyText` | `string` | `''` | 自定义复制按钮文案；为空时使用内置文案 |
| `isCopyable` | `boolean` | `true` | 是否显示复制保修单号按钮 |
| `isShowButton` | `boolean` | `true` | 是否显示操作按钮 |
| `isDisabled` | `boolean` | `false` | 是否禁用点击、复制与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由“保修卡”、商品名称、保修单号与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onAction` | `status: WarrantyCardStatus` | 点击操作按钮（不会触发 onClick；禁用时不触发） |
| `onCopy` | `warrantyNo: string` | 复制保修单号成功后触发（不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `WarrantyCardStatus` | 当前状态（非法值回退为 active） |
| `remainingDays` | `number` | 规范化后的剩余天数 |
| `percent` | `number` | 已使用进度百分比（0-100 的整数） |
| `copy` | `() => void` | 复制保修单号（禁用或不可复制时不执行） |
