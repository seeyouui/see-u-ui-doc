---
layout: doc
outline: deep
title: SubmitBar 提交订单栏
titleTemplate: SeeYouUI - SubmitBar 提交订单栏
description: SeeYouUI 组件库 SeeSubmitBar 提交订单栏
iframeSrc: /pages/seeSubmitBar/index
---

# SubmitBar 提交订单栏

> 用于订单结算页底部的提交栏。展示合计金额、提示文案与提交按钮，支持禁用/加载、安全区与固定底部，可插槽扩展左侧内容。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-submit-bar :price="30.5" button-text="提交订单" @on-submit="onSubmit" />
```

### 带提示

```html:line-numbers {}
<see-submit-bar :price="128" tip="你的收货地址不在配送范围内" button-text="结算" />
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| price | 金额。会转成数字；为 0、空值或无法转成数字时按 0 显示。负数、`NaN` 或无穷大按 0 处理，再按规范化后的 `decimalLength` 格式化；小数位数为 2 时显示 `0.00`，为 0 时显示 `0` | `number` | `0` |
| decimal-length | 小数位数。小于 0 时按 0 处理；不大于 0 时不显示小数部分。`null`、`undefined`、`NaN`、`Infinity` 或非数字时回退为 2，小数向下取整，最大为 100 | `number` | `2` |
| currency | 货币符号。`null` 时显示默认的 `¥` | `string` | `¥` |
| label | 价格左侧文案。`null` 时显示默认的 `合计：` | `string` | `合计：` |
| suffix-label | 价格右侧文案 | `string` | `''` |
| button-text | 按钮文字。`null` 时显示默认的 `提交订单` | `string` | `提交订单` |
| button-type | 按钮类型 | `'primary' \| 'success' \| 'warning' \| 'error' \| 'info'` | `primary` |
| is-disabled | 禁用 | `boolean` | `false` |
| is-loading | 加载中 | `boolean` | `false` |
| tip | 顶部提示 | `string` | `''` |
| is-safe-area | 底部安全区 | `boolean` | `true` |
| is-fixed | 固定底部 | `boolean` | `true` |
| z-index | 层级 | `number` | `100` |
| aria-label | 无障碍标签；为空时使用「提交订单栏」 | `string` | `''` |

### 键盘与无障碍

提交按钮是原生 `button`，可通过 Tab 聚焦；禁用或加载中时带有 `aria-disabled`，并不会触发 `on-submit`。H5 下聚焦提交按钮后按 Enter 或 Space 即可提交。

### Events

| 事件名 | 说明 |
|------|------|
| on-submit | 点击提交 |

### Slots

| 名称 | 说明 |
|------|------|
| default | 左侧价格区 |
| tip | 顶部提示 |
| button | 右侧按钮 |
