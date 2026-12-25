---
layout: doc
outline: deep
title: PointsCard 积分卡片
titleTemplate: SeeYouUI - PointsCard 积分卡片
description: SeeYouUI 组件库 seePointsCard 积分卡片组件
iframeSrc: /pages/seePointsCard/index
---

# PointsCard 积分卡片

积分卡片：展示可用积分、会员等级、即将过期积分与到期提示，支持升级进度、正常/已冻结/已过期状态，以及积分明细与兑换按钮，常用于会员中心、积分商城与积分账户页。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-points-card
    :points="12800"
    level-text="黄金会员"
    :expiring-points="300"
    expire-text="2026-12-31 到期"
    :next-level-points="20000"
    @onRedeem="onRedeem"
    @onDetail="onDetail"
    @onClick="onClick"
  />
</template>

<script setup>
const onRedeem = (points) => console.log('redeem', points)
const onDetail = () => console.log('detail')
const onClick = () => console.log('click')
</script>
```

title 为空时显示内置文案“我的积分”。levelText 为空时不显示会员等级行；expiringPoints 规范化后为 0 时不显示即将过期行；expireText 为空时不显示到期提示。

点击兑换按钮触发 onRedeem，参数为规范化后的可用积分；点击明细按钮触发 onDetail；两个按钮都不会触发 onClick。点击卡片其他区域触发 onClick。

## 数值与进度规则

- points、expiringPoints 与 nextLevelPoints 会先转成数字，再向下取整并限制为不小于 0；无法转成有限数字（如 NaN、Infinity）时按 0 处理。
- 积分显示时使用英文逗号作为千分位分隔符，例如 12800 显示为 12,800。
- nextLevelPoints 大于 0 时显示升级进度条。进度百分比 = 可用积分 / nextLevelPoints × 100，向下取整并限制在 0-100 之间。
- 可用积分小于 nextLevelPoints 时，进度文案为“距下一等级还差 N 积分”；可用积分大于或等于 nextLevelPoints 时，进度文案为“已达到下一等级”。

## 状态

```vue
<template>
  <see-points-card :points="5600" level-text="白银会员" status="frozen" />
  <see-points-card :points="0" expire-text="2026-12-01 已过期" status="expired" />
</template>
```

状态标签按状态显示：active 为“正常”，frozen 为“已冻结”，expired 为“已过期”。frozen 与 expired 状态下兑换按钮置灰且点击不触发 onRedeem，明细按钮仍可点击。非法的 status 回退为 active。可通过 redeemText 与 detailText 自定义按钮文案。

## 隐藏按钮与禁用

```vue
<template>
  <see-points-card :points="800" :is-show-redeem="false" />
  <see-points-card :points="800" :next-level-points="1000" is-disabled />
</template>
```

isShowRedeem 与 isShowDetail 分别控制兑换按钮与明细按钮，两者都为 false 时不显示底部按钮区。isDisabled 为 true 时两个按钮都置灰且点击不触发事件，点击卡片也不触发 onClick。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | `string` | `''` | 标题；为空时显示内置文案“我的积分” |
| `points` | `number \| string` | `0` | 可用积分。向下取整并限制为不小于 0；无法转成有限数字时按 0 处理 |
| `levelText` | `string` | `''` | 会员等级文案；为空时不显示 |
| `expiringPoints` | `number \| string` | `0` | 即将过期积分。向下取整并限制为不小于 0；无法转成有限数字时按 0 处理；为 0 时不显示 |
| `expireText` | `string` | `''` | 到期提示文案；为空时不显示 |
| `nextLevelPoints` | `number \| string` | `0` | 下一等级所需积分。向下取整并限制为不小于 0；无法转成有限数字时按 0 处理；大于 0 时显示升级进度 |
| `status` | `'active' \| 'frozen' \| 'expired'` | `'active'` | 状态；非法值回退为 active |
| `redeemText` | `string` | `''` | 自定义兑换按钮文案；为空时使用内置文案 |
| `detailText` | `string` | `''` | 自定义明细按钮文案；为空时使用内置文案 |
| `isShowRedeem` | `boolean` | `true` | 是否显示兑换按钮 |
| `isShowDetail` | `boolean` | `true` | 是否显示明细按钮 |
| `isDisabled` | `boolean` | `false` | 是否禁用点击与按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由标题、格式化后的积分、积分单位与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onRedeem` | `points: number` | 点击兑换按钮（不会触发 onClick；已冻结、已过期或禁用时不触发） |
| `onDetail` | - | 点击明细按钮（不会触发 onClick；禁用时不触发） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `PointsCardStatus` | 当前状态（非法值回退为 active） |
| `points` | `number` | 规范化后的可用积分 |
| `expiringPoints` | `number` | 规范化后的即将过期积分 |
| `percent` | `number` | 升级进度百分比（0-100，未设置下一等级所需积分时为 0） |
