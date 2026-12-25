---
layout: doc
outline: deep
title: PayButton 支付栏
titleTemplate: SeeYouUI - PayButton 支付栏
description: SeeYouUI 组件库 seePayButton 支付栏组件
iframeSrc: /pages/seePayButton/index
---

# PayButton 支付栏

底部支付栏：展示应付金额与支付按钮，支持加载/禁用、固定底栏与安全区，适用于结算与收银台。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-pay-button :amount="128.5" @onSubmit="onPay" />
</template>
```

## 自定义文案

```vue
<template>
  <see-pay-button
    :amount="99"
    currency="$"
    button-text="确认付款"
    tip-text="含运费"
  />
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| amount | `string \| number` | `''` | 应付金额。字符串会去掉数字、小数点和负号以外的字符；无法转成有限数字时按 0 显示 |
| currency | `string` | `'¥'` | 货币符号 |
| decimals | `number` | `2` | 小数位数。小于 0 时按 0 处理 |
| buttonText | `string` | `''` | 按钮文案（空则用默认「立即支付」） |
| tipText | `string` | `''` | 左侧提示文案 |
| isLoading | `boolean` | `false` | 加载中 |
| isDisabled | `boolean` | `false` | 禁用 |
| isFixed | `boolean` | `true` | 是否固定在底部（含安全区） |
| size | `'small' \| 'default' \| 'large'` | `'default'` | 尺寸 |
| ariaLabel | `string` | `''` | 无障碍标签 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| onSubmit | `(amount: string)` | 点击支付（禁用/加载中不触发） |

## Expose

| 属性 | 类型 | 说明 |
|------|------|------|
| displayAmount | `string` | 格式化后的金额展示文案（含货币） |
