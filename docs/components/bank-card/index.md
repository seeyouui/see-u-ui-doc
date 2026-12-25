---
layout: doc
outline: deep
title: BankCard 银行卡
titleTemplate: SeeYouUI - BankCard 银行卡
description: SeeYouUI 组件库 seeBankCard 银行卡组件
iframeSrc: /pages/seeBankCard/index
---

# BankCard 银行卡

银行卡展示卡片：银行名、卡类型、掩码/完整卡号与持卡人，适用于支付方式选择与账户列表。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-bank-card
    bank-name="SeeYou Bank"
    card-number="6222021234567890"
    card-type="debit"
    holder-name="MIKE GAO"
    @onClick="onPick"
  />
</template>
```

## 完整卡号与选中态

```vue
<template>
  <see-bank-card
    bank-name="Ocean Pay"
    card-number="6228480402564890018"
    card-type="credit"
    :is-masked="false"
    is-selected
    background="linear-gradient(135deg, #f6d365 0%, #fda085 100%)"
  />
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| bankName | `string` | `''` | 银行名称；为空时显示当前语言的“银行卡”/“Bank card” |
| cardNumber | `string` | `''` | 卡号（数字，可含空格；展示时自动分组） |
| cardType | `'debit' \| 'credit' \| 'savings' \| ''` | `''` | 卡类型 |
| holderName | `string` | `''` | 持卡人姓名 |
| isMasked | `boolean` | `true` | 是否掩码中间卡号（保留前 4 后 4）。去掉非数字字符后长度不超过 8 时，即使为 `true` 也显示完整卡号 |
| isSelected | `boolean` | `false` | 是否选中 |
| isDisabled | `boolean` | `false` | 是否禁用点击 |
| background | `string` | `''` | 卡片背景（CSS 颜色或渐变） |
| ariaLabel | `string` | `''` | 无障碍标签 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| onClick | `()` | 点击卡片（禁用时不触发） |

## Expose

| 属性 | 类型 | 说明 |
|------|------|------|
| displayNumber | `string` | 当前展示用卡号文案（已分组 / 掩码） |
