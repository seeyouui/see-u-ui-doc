---
layout: doc
outline: deep
title: TaskCard 任务卡片
titleTemplate: SeeYouUI - TaskCard 任务卡片
description: SeeYouUI 组件库 seeTaskCard 任务卡片组件
iframeSrc: /pages/seeTaskCard/index
---

# TaskCard 任务卡片

任务卡片：展示任务标题、说明、奖励文案与完成进度，支持待完成/进行中/可领取/已领取状态与操作按钮，常用于积分任务、新手任务与成长任务列表。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-task-card
    title="浏览 3 个商品"
    desc="每日 0 点刷新"
    reward-text="+20 积分"
    :current="1"
    :target="3"
    @onAction="onAction"
    @onClick="onClick"
  />
</template>

<script setup>
const onAction = (status) => console.log('action', status)
const onClick = () => console.log('click')
<\/script>
```

desc 与 rewardText 为空时分别不显示说明与奖励标签。target 大于 0 时显示进度条，进度百分比为 current 除以 target 并四舍五入为整数，最大为 100；进度文字显示为 current/target，current 超过 target 时按 target 显示。

点击操作按钮触发 onAction，参数为当前状态（非法状态回退为 todo），且不会触发 onClick；点击卡片其他区域触发 onClick。

## 数值规则

- current 与 target 会向下取整并限制为不小于 0；无法转成有限数字（如 NaN、Infinity）时按 0 处理。
- target 为 0 或非法值时不显示进度条，完成百分比按 0 处理。

## 状态

```vue
<template>
  <see-task-card title="分享给好友" reward-text="+10 积分" :current="1" :target="2" status="doing" />
  <see-task-card title="完成首单" reward-text="+50 积分" :current="1" :target="1" status="claimable" />
  <see-task-card title="完善个人资料" reward-text="+5 积分" status="claimed" />
</template>
```

操作按钮文案按状态显示：todo 为“去完成”，doing 为“继续”，claimable 为“领取”，claimed 为“已领取”。claimed 状态下按钮置灰且点击不触发 onAction。非法的 status 回退为 todo。可通过 buttonText 自定义按钮文案。

## 隐藏按钮与禁用

```vue
<template>
  <see-task-card title="浏览 3 个商品" :is-show-button="false" />
  <see-task-card title="邀请 5 位好友" :current="2" :target="5" is-disabled />
</template>
```

isDisabled 为 true 时操作按钮置灰且点击不触发 onAction，点击卡片也不触发 onClick。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | `string` | `''` | 任务标题 |
| `desc` | `string` | `''` | 任务说明；为空时不显示 |
| `rewardText` | `string` | `''` | 奖励文案（如 +20 积分）；为空时不显示 |
| `current` | `number` | `0` | 当前进度。向下取整并限制为不小于 0；无法转成有限数字时按 0 处理 |
| `target` | `number` | `0` | 目标进度。向下取整并限制为不小于 0；无法转成有限数字时按 0 处理；大于 0 时显示进度条 |
| `status` | `'todo' \\| 'doing' \\| 'claimable' \\| 'claimed'` | `'todo'` | 状态；非法值回退为 todo |
| `buttonText` | `string` | `''` | 自定义按钮文案；为空时按状态使用内置文案 |
| `isShowButton` | `boolean` | `true` | 是否显示操作按钮 |
| `isDisabled` | `boolean` | `false` | 是否禁用点击与操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由任务标题、标题与奖励文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onAction` | `status: TaskCardStatus` | 点击操作按钮（不会触发 onClick；已领取或禁用时不触发） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `TaskCardStatus` | 当前状态（非法值回退为 todo） |
| `current` | `number` | 当前进度（向下取整且不小于 0） |
| `percent` | `number` | 完成百分比（0-100 的整数） |
