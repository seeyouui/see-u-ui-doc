---
layout: doc
outline: deep
title: Wallet 钱包
titleTemplate: SeeYouUI - Wallet 钱包
description: SeeYouUI 组件库 seeWallet 钱包组件
iframeSrc: /pages/seeWallet/index
---

# Wallet 钱包

钱包卡片：展示余额、冻结金额与积分，支持隐藏/显示金额、充值与提现按钮及 primary/dark 两种主题，常用于个人中心与资产页。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-wallet :balance="12345.6" :frozen="200" :points="8600" @onRecharge="onRecharge" @onWithdraw="onWithdraw" />
</template>

<script setup>
const onRecharge = () => console.log('recharge')
const onWithdraw = () => console.log('withdraw')
<\/script>
```

frozen 与 points 不传时不显示对应统计项。点击充值、提现按钮分别触发 onRecharge、onWithdraw，不会触发 onClick；点击隐藏/显示按钮切换金额显示并触发 onToggleHidden，同样不会触发 onClick。

## 隐藏金额与主题

```vue
<template>
  <see-wallet theme="dark" :balance="520" :frozen="0" is-hidden @onToggleHidden="onToggleHidden" />
  <see-wallet :balance="88" :is-rechargeable="false" :is-withdrawable="false" :is-hideable="false" />
</template>

<script setup>
const onToggleHidden = (hidden) => console.log(hidden)
<\/script>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | `string` | `''` | 标题；为空时使用内置文案 |
| `balance` | `number` | `0` | 余额。无法转成有限数字时按 0 处理 |
| `frozen` | `number` | - | 冻结金额；不传时不显示。显示时无法转成有限数字则按 0 处理 |
| `points` | `number` | - | 积分；不传时不显示。显示时向下取整，负数显示为 0 |
| `currency` | `string` | `'¥'` | 货币符号 |
| `decimals` | `number` | `2` | 小数位数。先向下取整，再限制在 0 到 4；无法转成有限数字时按 0 处理 |
| `isHidden` | `boolean` | `false` | 是否隐藏金额（初始值，变化时同步） |
| `isHideable` | `boolean` | `true` | 是否显示隐藏/显示金额按钮 |
| `isRechargeable` | `boolean` | `true` | 是否显示充值按钮 |
| `isWithdrawable` | `boolean` | `true` | 是否显示提现按钮 |
| `rechargeText` | `string` | `''` | 充值按钮文案；为空时使用内置文案 |
| `withdrawText` | `string` | `''` | 提现按钮文案；为空时使用内置文案 |
| `theme` | `'primary' \\| 'dark'` | `'primary'` | 主题；非法值回退为 primary |
| `isDisabled` | `boolean` | `false` | 是否禁用点击与按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由标题与当前显示的余额以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onRecharge` | - | 点击充值按钮（不会触发 onClick，禁用时不触发） |
| `onWithdraw` | - | 点击提现按钮（不会触发 onClick，禁用时不触发） |
| `onToggleHidden` | `(hidden: boolean)` | 点击隐藏/显示按钮后触发，返回切换后的隐藏状态（不会触发 onClick，禁用时不触发） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `formattedBalance` | `string` | 格式化后的余额（含货币符号，不受隐藏影响） |
| `isHidden` | `boolean` | 当前是否隐藏金额 |
| `toggleHidden` | `() => void` | 切换隐藏/显示金额 |
