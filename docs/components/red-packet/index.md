---
layout: doc
outline: deep
title: RedPacket 红包
titleTemplate: SeeYouUI - RedPacket 红包
description: SeeYouUI 组件库 seeRedPacket 红包组件
iframeSrc: /pages/seeRedPacket/index
---

# RedPacket 红包

红包卡片：展示发送者、祝福语与领取金额，支持未拆/已领取/已过期/已抢完状态、开红包按钮及 red/gold 两种主题，常用于营销活动、节日红包与群红包。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-red-packet sender="SeeYouUI" expire-text="2026-12-31 前有效" @onOpen="onOpen" @onClick="onClick" />
</template>

<script setup>
const onOpen = () => console.log('open')
const onClick = () => console.log('click')
<\/script>
```

未拆状态显示开红包按钮，点击按钮触发 onOpen，不会触发 onClick；点击卡片其他区域触发 onClick。组件本身不修改 status，领取成功后由外部将 status 设为 opened。sender 与 expireText 为空时不显示对应内容。

## 已领取与其他状态

```vue
<template>
  <see-red-packet status="opened" :amount="8.88" theme="gold" sender="小明" />
  <see-red-packet status="expired" sender="活动中心" />
  <see-red-packet status="empty" sender="好友群" />
</template>
```

status 为 opened 时显示格式化后的金额；为 expired 或 empty 时显示对应状态文案，且不显示开红包按钮。非法的 status 回退为 unopened，非法的 theme 回退为 red。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `sender` | `string` | `''` | 发送者名称；为空时不显示 |
| `blessing` | `string` | `''` | 祝福语；为空时使用内置文案 |
| `amount` | `number` | `0` | 红包金额（已领取时显示）。无法转成有限数字时按 0 显示；负数保留负号，并按绝对值加千分位 |
| `currency` | `string` | `'¥'` | 货币符号 |
| `decimals` | `number` | `2` | 小数位数。先向下取整，再限制在 0 到 4；无法转成有限数字时按 0 处理 |
| `status` | `'unopened' \\| 'opened' \\| 'expired' \\| 'empty'` | `'unopened'` | 状态；非法值回退为 unopened |
| `openText` | `string` | `''` | 开红包按钮文案；为空时使用内置文案 |
| `expireText` | `string` | `''` | 过期时间提示；为空时不显示 |
| `theme` | `'red' \\| 'gold'` | `'red'` | 主题；非法值回退为 red |
| `isDisabled` | `boolean` | `false` | 是否禁用点击与开红包 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由发送者、祝福语与状态文案以空格拼接，已领取时追加金额 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onOpen` | - | 点击开红包按钮（不会触发 onClick，禁用时不触发） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `RedPacketStatus` | 当前状态（非法值回退为 unopened） |
| `formattedAmount` | `string` | 格式化后的金额（含货币符号） |
