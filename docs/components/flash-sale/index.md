---
layout: doc
outline: deep
title: FlashSale 秒杀
titleTemplate: SeeYouUI - FlashSale 秒杀
description: SeeYouUI 组件库 seeFlashSale 秒杀组件
iframeSrc: /pages/seeFlashSale/index
---

# FlashSale 秒杀

秒杀商品卡片：展示商品图片、标题、秒杀价、原价、已抢进度、时间提示与抢购按钮，支持即将开始/进行中/已抢光/已结束状态，常用于秒杀会场与限时抢购列表。

## 平台兼容性

| `App(vue)` | `App(nvue)` |  H5  |  小程序  |
| `:-------:` | `:--------:` | :--: | :-----: |
| `✅` | `✅` |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-flash-sale
    title="无线蓝牙耳机"
    :price="99"
    :origin-price="299"
    :sold="68"
    :total="100"
    time-text="距结束 01:23:45"
    @onBuy="onBuy"
    @onClick="onClick"
  />
</template>

<script setup>
const onBuy = () => console.log('buy')
const onClick = () => console.log('click')
<\/script>
```

已抢进度按 sold / total 计算并限制在 0 到 100 之间；total 为 0 时进度为 0（已抢光状态为 100）。点击抢购按钮触发 onBuy，不会触发 onClick；点击卡片其他区域触发 onClick。originPrice 为 0 时不显示原价，image 为空时显示占位图。组件不内置倒计时，可配合 CountDown 更新 timeText。

## 状态

```vue
<template>
  <see-flash-sale title="智能手表" status="upcoming" :price="499" :origin-price="899" time-text="距开始 02:00:00" />
  <see-flash-sale title="保温杯" status="soldout" :price="19.9" :origin-price="59" :sold="100" :total="100" />
  <see-flash-sale title="充电宝" status="ended" :price="79" :sold="40" :total="80" />
</template>
```

只有 ongoing 状态且未禁用时抢购按钮可点击；upcoming、soldout、ended 状态下按钮置灰且不触发 onBuy，按钮文案按状态显示内置文案。非法的 status 回退为 ongoing。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | `string` | `''` | 商品标题 |
| `image` | `string` | `''` | 商品图片地址；为空时显示占位图 |
| `price` | `number` | `0` | 秒杀价 |
| `originPrice` | `number` | `0` | 原价；小于等于 0 时不显示 |
| `currency` | `string` | `'¥'` | 货币符号 |
| `decimals` | `number` | `2` | 小数位数。先向下取整，再限制在 0 到 4；无法转成有限数字时按 0 处理 |
| `sold` | `number` | `0` | 已抢数量。负数按 0 计算进度；无法转成有限数字时按 0 处理 |
| `total` | `number` | `0` | 总库存。小于等于 0 时，已抢光状态进度为 100，其他状态为 0 |
| `timeText` | `string` | `''` | 倒计时或时间提示文案；为空时不显示 |
| `status` | `'upcoming' \\| 'ongoing' \\| 'soldout' \\| 'ended'` | `'ongoing'` | 状态；非法值回退为 ongoing |
| `buttonText` | `string` | `''` | 按钮文案；为空时按状态使用内置文案 |
| `isShowProgress` | `boolean` | `true` | 是否显示抢购进度 |
| `isDisabled` | `boolean` | `false` | 是否禁用点击与按钮 |
| `ariaLabel` | `string` | `''` | 无障碍标签；为空时由秒杀标题、商品标题与秒杀价以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `onClick` | - | 点击卡片（禁用时不触发） |
| `onBuy` | - | 点击抢购按钮（仅进行中且未禁用时触发，不会触发 onClick） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| `status` | `FlashSaleStatus` | 当前状态（非法值回退为 ongoing） |
| `percent` | `number` | 已抢百分比（0 到 100 的整数） |
| `formattedPrice` | `string` | 格式化后的秒杀价（含货币符号） |
