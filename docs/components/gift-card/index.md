---
layout: doc
outline: deep
title: GiftCard 礼品卡
titleTemplate: SeeYouUI - GiftCard 礼品卡
description: SeeYouUI 组件库 seeGiftCard 礼品卡组件
iframeSrc: /pages/seeGiftCard/index
---

# GiftCard 礼品卡

礼品卡：展示礼品卡名称、卡号（可隐藏中间部分）、余额、面值、有效期与状态（可用/已用完/已过期），支持使用按钮与 red/blue/dark 三种主题，常用于礼品卡包与储值卡列表。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-gift-card
    title="See 礼品卡"
    card-no="6228000012345678"
    :balance="200"
    :face-value="500"
    expire-text="有效期至 2027-12-31"
    @onUse="onUse"
    @onClick="onClick"
  />
</template>

<script setup>
const onUse = () => console.log('use')
const onClick = () => console.log('click')
</script>
```

卡号默认隐藏中间部分，仅保留前 4 位与后 4 位，并按每 4 位分组显示；设置 `:is-masked="false"` 可显示完整卡号。去掉空格后卡号长度不超过 8 时，即使 `isMasked` 为 `true` 也显示完整卡号。点击使用按钮触发 `onUse`，不会触发 `onClick`。

## 状态与主题

```vue
<template>
  <see-gift-card theme="blue" card-no="6228000011112222" :balance="0" status="used" />
  <see-gift-card theme="dark" card-no="6228000087654321" :balance="50" status="expired" :is-masked="false" />
</template>
```

状态为 `used` 或 `expired` 时卡片置灰，且不显示使用按钮。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| title | `string` | `''` | 礼品卡名称；为空时使用内置文案 |
| cardNo | `string` | `''` | 卡号 |
| isMasked | `boolean` | `true` | 是否隐藏卡号中间部分（保留前 4 位与后 4 位）。去掉空格后长度不超过 8 时，即使为 `true` 也显示完整卡号 |
| balance | `number` | `0` | 余额。无法转成有限数字时按 0 处理 |
| faceValue | `number` | `0` | 面值；大于 0 时显示。无法转成有限数字时按 0 处理，因此不显示 |
| currency | `string` | `'¥'` | 货币符号 |
| decimals | `number` | `2` | 小数位数。先向下取整，再限制在 0 到 4；无法转成有限数字时按 0 处理 |
| expireText | `string` | `''` | 有效期说明 |
| status | `'available' \| 'used' \| 'expired'` | `'available'` | 状态；非法值回退为 available |
| statusText | `string` | `''` | 自定义状态文案；为空时按 status 使用内置文案 |
| isUsable | `boolean` | `true` | 是否显示使用按钮（仅可用状态显示） |
| useText | `string` | `''` | 使用按钮文案；为空时使用内置文案 |
| theme | `'red' \| 'blue' \| 'dark'` | `'red'` | 主题；非法值回退为 red |
| isDisabled | `boolean` | `false` | 是否禁用点击与使用按钮 |
| ariaLabel | `string` | `''` | 无障碍标签；为空时由名称、余额与状态以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| onClick | - | 点击卡片（禁用时不触发） |
| onUse | - | 点击使用按钮（不会触发 onClick，禁用时不触发） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| displayCardNo | `string` | 展示用卡号（可能已隐藏中间部分） |
| formattedBalance | `string` | 格式化后的余额（含货币符号） |
| statusLabel | `string` | 当前状态文案 |
