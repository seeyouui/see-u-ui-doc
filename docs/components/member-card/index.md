---
layout: doc
outline: deep
title: MemberCard 会员卡
titleTemplate: SeeYouUI - MemberCard 会员卡
description: SeeYouUI 组件库 seeMemberCard 会员卡组件
iframeSrc: /pages/seeMemberCard/index
---

# MemberCard 会员卡

会员卡：展示会员等级、昵称或卡号、积分、成长值升级进度与有效期，支持操作按钮与 gold/dark/primary 三种主题，常用于会员中心与个人中心。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-member-card
    level="黄金会员"
    name="See 用户"
    :points="2680"
    :growth="680"
    :next-growth="1000"
    expire-text="有效期至 2027-12-31"
    @onAction="onBenefits"
  />
</template>

<script setup>
const onBenefits = () => console.log('benefits')
</script>
```

## 主题

```vue
<template>
  <see-member-card
    theme="dark"
    level="黑金会员"
    name="VIP 0001"
    :points="12000"
    :growth="1000"
    :next-growth="1000"
    growth-text="已达最高等级"
  />
  <see-member-card theme="primary" name="See 用户" :points="320" :is-action="false" />
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| level | `string` | `''` | 会员等级名称；为空时使用内置文案「普通会员」 |
| name | `string` | `''` | 会员昵称或卡号 |
| points | `number` | `0` | 当前积分（按千分位展示）。无法转成有限数字时按 0 处理 |
| pointsLabel | `string` | `''` | 积分标签文案；为空时使用内置文案「积分」 |
| growth | `number` | `0` | 当前成长值。无法转成有限数字时按 0 处理 |
| nextGrowth | `number` | `0` | 升级所需成长值；小于等于 0 时不显示进度。无法转成有限数字时按 0 处理 |
| growthText | `string` | `''` | 成长值说明；为空且 nextGrowth 大于 0 时显示「成长值 growth/nextGrowth」 |
| expireText | `string` | `''` | 有效期说明 |
| isAction | `boolean` | `true` | 是否显示操作按钮 |
| actionText | `string` | `''` | 操作按钮文案；为空时使用内置文案「会员权益」 |
| theme | `'gold' \| 'dark' \| 'primary'` | `'gold'` | 主题；非法值回退为 gold |
| isDisabled | `boolean` | `false` | 是否禁用点击与操作按钮 |
| ariaLabel | `string` | `''` | 无障碍标签；为空时由等级、昵称与积分拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| onClick | - | 点击卡片（禁用时不触发） |
| onAction | - | 点击操作按钮（不会触发 onClick，禁用时不触发） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| progress | `number` | 升级进度百分比。nextGrowth 大于 0 时为 growth / nextGrowth × 100，四舍五入并限制在 0 到 100 的整数；nextGrowth 不大于 0 时为 0。无法转成有限数字的 growth 或 nextGrowth 按 0 处理 |
| formattedPoints | `string` | 千分位格式化后的积分 |
