---
layout: doc
outline: deep
title: Invoice 发票信息
titleTemplate: SeeYouUI - Invoice 发票信息
description: SeeYouUI 组件库 seeInvoice 发票信息组件
iframeSrc: /pages/seeInvoice/index
---

# Invoice 发票信息

订单页发票信息卡片：未填写态与展示态，支持个人/企业抬头、税号、默认标记与缺税号提示。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-invoice @onClick="onEdit" />
  <see-invoice title="张三" is-default @onClick="onEdit" />
</template>
```

## 企业抬头

```vue
<template>
  <see-invoice invoice-type="company" title="示例科技有限公司" tax-no="91310000MA1XXXXX0X" />
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| invoiceType | `'personal' \| 'company'` | `'personal'` | 抬头类型：个人 / 企业 |
| title | `string` | `''` | 发票抬头。去掉首尾空白后为空时展示未填写态 |
| taxNo | `string` | `''` | 税号（企业抬头）。去掉首尾空白后为空时，企业抬头会显示缺税号提示 |
| emptyText | `string` | `''` | 未填写态文案；为空时使用语言包：中文「请填写发票信息」，英文「Add invoice details」 |
| isDefault | `boolean` | `false` | 是否默认发票 |
| editable | `boolean` | `true` | 是否可点击（显示右侧箭头） |
| isDisabled | `boolean` | `false` | 是否禁用点击 |
| ariaLabel | `string` | `''` | 无障碍标签 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| onClick | `()` | 点击卡片（不可编辑或禁用时不触发） |

## Slots

| 名称 | 说明 |
|------|------|
| default | 抬头下方的自定义内容 |

## Expose

| 属性 | 类型 | 说明 |
|------|------|------|
| isEmpty | `boolean` | 是否未填写。`title` 去掉首尾空白后为空时为 true |
| isValid | `boolean` | 是否有效。`title` 去掉首尾空白后不为空，且企业抬头的 `taxNo` 去掉首尾空白后不为空 |
