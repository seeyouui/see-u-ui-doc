---
layout: doc
outline: deep
title: InviteCard 邀请卡片
titleTemplate: SeeYouUI - InviteCard 邀请卡片
description: SeeYouUI 组件库 seeInviteCard 邀请卡片组件
iframeSrc: /pages/seeInviteCard/index
---

# InviteCard 邀请卡片

邀请好友卡片：展示标题、说明、邀请码（可复制）、奖励说明、已邀请人数、累计奖励与目标进度，支持进行中/已完成/已结束状态与立即邀请按钮，常用于拉新活动、分销推广与会员邀请。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-invite-card
    desc="邀请好友注册，双方都有奖励"
    invite-code="SEE2026"
    reward-text="每邀请 1 位好友得 20 积分"
    :invited="3"
    :reward="60"
    :target="5"
    @onCopy="onCopy"
    @onInvite="onInvite"
    @onClick="onClick"
  />
</template>

<script setup>
const onCopy = (code) => console.log('copy', code)
const onInvite = () => console.log('invite')
const onClick = () => console.log('click')
</script>
```

title 为空时使用内置标题“邀请好友”。inviteCode 为空时邀请码显示为 -，且不显示复制按钮。desc 与 rewardText 为空时分别不显示说明与奖励说明。target 大于 0 时显示目标进度条，进度百分比为已邀请人数除以目标人数并四舍五入为整数，最大为 100。

点击复制按钮会通过 `uni.setClipboardData` 写入邀请码，写入成功后触发 onCopy 并携带邀请码；点击立即邀请触发 onInvite；两者都不会触发 onClick。点击卡片其他区域触发 onClick。

## 数值规则

- invited 与 target 会向下取整并限制为不小于 0；无法转成有限数字（如 NaN、Infinity）时按 0 处理。
- reward 会限制为不小于 0，并四舍五入保留最多 2 位小数；无法转成有限数字时按 0 处理。
- target 为 0 或非法值时不显示进度条，完成百分比按 0 处理。

## 状态

```vue
<template>
  <see-invite-card invite-code="SEE2026" :invited="5" :reward="100" :target="5" status="completed" />
  <see-invite-card invite-code="OLD2025" :invited="2" :target="5" status="expired" />
</template>
```

复制按钮与立即邀请按钮只在 active 状态且未禁用时显示；completed 与 expired 状态下两者都隐藏。非法的 status 回退为 active。可通过 statusText 自定义状态文案。

## 隐藏按钮与禁用

```vue
<template>
  <see-invite-card invite-code="SEE2026" :is-copyable="false" />
  <see-invite-card invite-code="SEE2026" is-disabled />
</template>
```

isCopyable 与 isShowInvite 可分别隐藏复制按钮与邀请按钮。isDisabled 为 true 时隐藏复制与邀请按钮，且点击卡片不触发 onClick。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | `string` | `''` | 标题；为空时使用内置文案 |
| `desc` | `string` | `''` | 说明文案；为空时不显示 |
| `inviteCode` | `string` | `''` | 邀请码；为空时显示 - 且不显示复制按钮 |
| `rewardText` | `string` | `''` | 奖励说明文案；为空时不显示 |
| `invited` | `number` | `0` | 已邀请人数。向下取整并限制为不小于 0；无法转成有限数字时按 0 处理 |
| `reward` | `number` | `0` | 累计奖励。限制为不小于 0 并四舍五入保留最多 2 位小数；无法转成有限数字时按 0 处理 |
| `target` | `number` | `0` | 邀请目标人数。向下取整并限制为不小于 0；无法转成有限数字时按 0 处理；大于 0 时显示进度条 |
| `status` | `'active' \\| 'completed' \\| 'expired'` | `'active'` | 状态；非法值回退为 active |
| `statusText` | `string` | `''` | 自定义状态文案；为空时按状态使用内置文案 |
| `copyText` | `string` | `''` | 复制按钮文案；为空时使用内置文案 |
| `inviteText` | `string` | `''` | 邀请按钮文案；为空时使用内置文案 |
| `isCopyable` | `boolean` | `true` | 是否显示复制按钮 |
| `isShowInvite` | `boolean` | `true` | 是否显示邀请按钮 |
| `isDisabled` | `boolean` | `false` | 是否禁用点击并隐藏操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由标题、邀请码与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onCopy` | `code: string` | 邀请码写入剪贴板成功后触发（不会触发 onClick） |
| `onInvite` | - | 点击立即邀请按钮（不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `InviteCardStatus` | 当前状态（非法值回退为 active） |
| `invited` | `number` | 已邀请人数（向下取整且不小于 0） |
| `percent` | `number` | 目标完成百分比（0-100 的整数） |
| `copy` | `() => void` | 复制邀请码（与点击复制按钮行为一致，不可复制时不执行） |
