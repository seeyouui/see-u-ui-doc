---
layout: doc
outline: deep
title: StoreCard 门店卡片
titleTemplate: SeeYouUI - StoreCard 门店卡片
description: SeeYouUI 组件库 seeStoreCard 门店卡片组件
iframeSrc: /pages/seeStoreCard/index
---

# StoreCard 门店卡片

门店卡片：展示门店图片、名称、营业状态、地址、距离、营业时间与标签，支持一键拨打电话与导航按钮，常用于门店列表、自提点选择与附近门店。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-store-card
    name="See 门店（人民广场店）"
    address="上海市黄浦区人民大道 1 号"
    distance="1.2km"
    hours="10:00-22:00"
    phone="021-12345678"
    @onCall="onCall"
    @onNavigate="onNavigate"
  />
</template>

<script setup>
const onCall = (phone) => console.log(phone)
const onNavigate = () => console.log('navigate')
</script>
```

电话按钮通过 `uni.makePhoneCall` 拨打 `phone`，拨打成功后触发 `onCall`；导航按钮仅触发 `onNavigate`，由业务方自行打开地图。

## 营业状态与标签

```vue
<template>
  <see-store-card
    name="See 门店（静安店）"
    status="rest"
    address="上海市静安区南京西路 1 号"
    distance="3.5km"
    :tags="['可自提', '免费停车']"
  />
  <see-store-card name="See 门店（徐汇店）" status="closed" :is-navigable="false" />
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| name | `string` | `''` | 门店名称 |
| image | `string` | `''` | 门店图片地址；为空时显示占位图标 |
| address | `string` | `''` | 门店地址 |
| distance | `string` | `''` | 距离文案（如 1.2km） |
| hours | `string` | `''` | 营业时间 |
| phone | `string` | `''` | 联系电话；为空时不显示电话按钮 |
| status | `'open' \| 'closed' \| 'rest'` | `'open'` | 营业状态；非法值回退为 open |
| statusText | `string` | `''` | 自定义状态文案；为空时按 status 使用内置文案 |
| tags | `string[]` | `[]` | 标签列表 |
| isCallable | `boolean` | `true` | 是否显示电话按钮（需同时设置 phone） |
| isNavigable | `boolean` | `true` | 是否显示导航按钮 |
| isDisabled | `boolean` | `false` | 是否禁用点击、电话与导航 |
| ariaLabel | `string` | `''` | 无障碍标签；为空时由名称、状态、地址与距离以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| onClick | - | 点击卡片（禁用时不触发） |
| onCall | `(phone: string)` | 拨打门店电话成功（不会触发 onClick） |
| onNavigate | - | 点击导航按钮（不会触发 onClick，禁用时不触发） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| statusLabel | `string` | 当前状态文案 |
| call | `() => void` | 拨打门店电话 |
