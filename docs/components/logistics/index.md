---
layout: doc
outline: deep
title: Logistics 物流信息
titleTemplate: SeeYouUI - Logistics 物流信息
description: SeeYouUI 组件库 seeLogistics 物流信息组件
iframeSrc: /pages/seeLogistics/index
---

# Logistics 物流信息

订单物流状态卡片：展示物流状态、最新轨迹与时间、承运商与运单号，支持复制运单号与点击查看详情。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-logistics
    status="transit"
    latest-text="包裹已到达上海转运中心"
    latest-time="12-18 10:20"
    company="顺丰速运"
    tracking-no="SF1234567890"
    @onClick="onDetail"
    @onCopy="onCopy"
  />
</template>
```

## 自定义状态文案

```vue
<template>
  <see-logistics status-text="海关清关中" latest-text="包裹正在清关" :is-copyable="false" />
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| status | `'pending' \| 'transit' \| 'delivering' \| 'signed' \| 'exception'` | `'transit'` | 物流状态 |
| statusText | `string` | `''` | 自定义状态文案；为空时按 status 使用语言包内置文案（如中文「运输中」，英文「In transit」） |
| latestText | `string` | `''` | 最新轨迹描述；为空时使用语言包：中文「暂无物流信息」，英文「No tracking updates yet」 |
| latestTime | `string` | `''` | 最新轨迹时间 |
| company | `string` | `''` | 承运商名称 |
| trackingNo | `string` | `''` | 运单号 |
| isCopyable | `boolean` | `true` | 是否显示复制运单号 |
| isDisabled | `boolean` | `false` | 是否禁用点击查看详情 |
| ariaLabel | `string` | `''` | 无障碍标签；为空时由状态文案、latestText、承运商与运单号中的非空项以空格拼接而成 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| onClick | `()` | 点击卡片（禁用时不触发） |
| onCopy | `(trackingNo: string)` | 复制运单号成功 |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| statusLabel | `string` | 当前状态文案 |
| copy | `() => void` | 复制运单号 |
