---
layout: doc
outline: deep
title: QueueCard 排队卡片
titleTemplate: SeeYouUI - QueueCard 排队卡片
description: SeeYouUI 组件库 seeQueueCard 排队卡片组件
iframeSrc: /pages/seeQueueCard/index
---

# QueueCard 排队卡片

排队取号卡片：展示门店、我的号码、桌型、前方等待数、预计等待分钟、当前叫号与提示，支持排队中/已叫号/已过号/已完成状态，以及取消排队与刷新按钮，常用于餐厅取号、医院叫号与政务大厅排队。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-queue-card
    store-name="海底捞 静安店"
    queue-no="A128"
    type-text="小桌 1-2 人"
    current-no="A120"
    :ahead="8"
    :wait-minutes="25"
    tip-text="过号请重新取号"
    @onCancel="onCancel"
    @onRefresh="onRefresh"
    @onClick="onClick"
  />
</template>

<script setup>
const onCancel = () => console.log('cancel')
const onRefresh = () => console.log('refresh')
const onClick = () => console.log('click')
<\/script>
```

queueNo 为空时号码显示为 -。typeText 为空时不显示桌型；currentNo 与 tipText 都为空时不显示提示行。点击取消排队触发 onCancel，点击刷新触发 onRefresh，两者都不会触发 onClick；点击卡片其他区域触发 onClick。组件不主动请求排队数据，可在 onRefresh 中更新 ahead、waitMinutes 与 currentNo。

## 状态

```vue
<template>
  <see-queue-card store-name="市民服务中心" queue-no="B036" current-no="B036" status="called" tip-text="请前往 3 号窗口" />
  <see-queue-card store-name="口腔医院 门诊" queue-no="C012" current-no="C015" status="passed" />
  <see-queue-card store-name="银行营业厅" queue-no="D088" status="done" :is-show-refresh="false" />
</template>
```

取消排队按钮只在 waiting 或 called 状态且未禁用时显示；passed 与 done 状态下不显示取消按钮。非法的 status 回退为 waiting。可通过 statusText 自定义状态文案。

## 隐藏按钮与禁用

```vue
<template>
  <see-queue-card store-name="海底捞 静安店" queue-no="A128" :is-show-cancel="false" />
  <see-queue-card store-name="海底捞 静安店" queue-no="A128" is-disabled />
</template>
```

isShowCancel 与 isShowRefresh 可分别隐藏按钮，两个按钮都隐藏时不渲染底部操作区。isDisabled 为 true 时隐藏操作区，且点击卡片不触发 onClick。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `storeName` | `string` | `''` | 门店名称 |
| `queueNo` | `string` | `''` | 我的排队号码；为空时显示 - |
| `typeText` | `string` | `''` | 桌型或队列说明（如 小桌 1-2 人）；为空时不显示 |
| `currentNo` | `string` | `''` | 当前叫号；为空时不显示 |
| `ahead` | `number` | `0` | 前方等待数。向下取整并限制为不小于 0；无法转成有限数字时按 0 处理 |
| `waitMinutes` | `number` | `0` | 预计等待分钟数。向下取整并限制为不小于 0；无法转成有限数字时按 0 处理 |
| `tipText` | `string` | `''` | 提示文案；为空时不显示 |
| `status` | `'waiting' \\| 'called' \\| 'passed' \\| 'done'` | `'waiting'` | 状态；非法值回退为 waiting |
| `statusText` | `string` | `''` | 自定义状态文案；为空时按状态使用内置文案 |
| `cancelText` | `string` | `''` | 取消按钮文案；为空时使用内置文案 |
| `refreshText` | `string` | `''` | 刷新按钮文案；为空时使用内置文案 |
| `isShowCancel` | `boolean` | `true` | 是否显示取消按钮 |
| `isShowRefresh` | `boolean` | `true` | 是否显示刷新按钮 |
| `isDisabled` | `boolean` | `false` | 是否禁用点击并隐藏操作按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由排队标题、门店名称、号码与状态文案以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onCancel` | - | 点击取消排队按钮（不会触发 onClick） |
| `onRefresh` | - | 点击刷新按钮（不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `QueueCardStatus` | 当前状态（非法值回退为 waiting） |
| `ahead` | `number` | 前方等待数（向下取整且不小于 0） |
| `waitMinutes` | `number` | 预计等待分钟数（向下取整且不小于 0） |
