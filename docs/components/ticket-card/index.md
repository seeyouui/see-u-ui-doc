---
layout: doc
outline: deep
title: TicketCard 票券卡片
titleTemplate: SeeYouUI - TicketCard 票券卡片
description: SeeYouUI 组件库 seeTicketCard 票券卡片组件
iframeSrc: /pages/seeTicketCard/index
---

# TicketCard 票券卡片

票券卡片：展示标题、场次、时间、地点、座位与分组票券码，支持未使用/已使用/已过期/已退款状态、复制票券码、使用按钮及 primary/orange/dark 三种主题，常用于电影票、演出票与门票订单。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-ticket-card
    title="星际穿越 重映"
    subtitle="IMAX 3D"
    time="2026-12-31 19:30"
    venue="万达影城 3 号厅"
    seat="6 排 8 座"
    code="TK20261231001"
    @onAction="onAction"
    @onCopy="onCopy"
  />
</template>

<script setup>
const onAction = () => console.log('action')
const onCopy = (code) => console.log(code)
<\/script>
```

票券码会去除空白后按 4 位分组展示。点击复制按钮会调用 `uni.setClipboardData` 写入原始票券码，成功后触发 onCopy；点击使用按钮触发 onAction；两者都不会触发 onClick。subtitle、time、venue、seat 与 code 为空时不显示对应内容。

## 状态与主题

```vue
<template>
  <see-ticket-card title="城市音乐节" status="used" code="MF88001234" theme="orange" />
  <see-ticket-card title="海洋馆门票" status="expired" code="AQ55667788" />
  <see-ticket-card title="演唱会 VIP" status="refunded" code="VIP00000001" theme="dark" />
</template>
```

status 为 used、expired 或 refunded 时不显示使用按钮；非法的 status 回退为 unused，非法的 theme 回退为 primary。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | `string` | `''` | 票券标题 |
| `subtitle` | `string` | `''` | 副标题（如场次、票种）；为空时不显示 |
| `time` | `string` | `''` | 使用时间；为空时不显示 |
| `venue` | `string` | `''` | 地点；为空时不显示 |
| `seat` | `string` | `''` | 座位；为空时不显示 |
| `code` | `string` | `''` | 票券码（按 4 位分组展示）；为空时不显示票券码区域 |
| `status` | `'unused' \\| 'used' \\| 'expired' \\| 'refunded'` | `'unused'` | 状态；非法值回退为 unused |
| `isActionable` | `boolean` | `true` | 是否显示操作按钮（仅未使用状态显示） |
| `actionText` | `string` | `''` | 操作按钮文案；为空时使用内置文案 |
| `isCopyable` | `boolean` | `true` | 是否显示复制票券码按钮 |
| `theme` | `'primary' \\| 'orange' \\| 'dark'` | `'primary'` | 主题；非法值回退为 primary |
| `isDisabled` | `boolean` | `false` | 是否禁用点击与按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由标题与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onAction` | - | 点击使用按钮（不会触发 onClick，禁用时不触发） |
| `onCopy` | `(code: string)` | 复制票券码成功后触发，返回原始票券码（不会触发 onClick，禁用时不触发） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `TicketCardStatus` | 当前状态（非法值回退为 unused） |
| `formattedCode` | `string` | 分组展示的票券码 |
| `copy` | `() => void` | 复制票券码 |
