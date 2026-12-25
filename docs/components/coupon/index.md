---
layout: doc
outline: deep
title: Coupon 优惠券
titleTemplate: SeeYouUI - Coupon 优惠券
description: SeeYouUI 组件库 seeCoupon 优惠券组件
iframeSrc: /pages/seeCoupon/index
---

# Coupon 优惠券

> 电商优惠券卡片组件。左右两段式布局（金额区 + 信息区），中间齿轮缺口装饰，支持四种主题色、多种状态（可用/已领取/已使用/已过期）和右上角标签。适用于优惠券列表、卡券中心等场景。

## 平台差异说明

| App（vue） | App（nvue） | H5  | 小程序 |
| ---------- | ----------- | --- | ------ |
| √          | √           | √   | √      |

## 基础用法

- 设置 `amount`、`unit`、`condition` 渲染基础金额券。

```html:line-numbers {}
<see-coupon :amount="10" unit="¥" condition="满 100 元可用" title="新人专享券" />
```

## 折扣券

- 通过 `discountText` 设置折扣文案（优先于 `amount` 显示）。

```html:line-numbers {}
<see-coupon discount-text="8.8 折" condition="满 50 元可用" title="全场折扣券" type="warning" />
```

## 主题色

- 通过 `type` 设置主题色：`primary`（蓝）、`warning`（橙）、`success`（绿）、`error`（红）。

```html:line-numbers {}
<see-coupon :amount="20" title="新人券" type="primary" />
<see-coupon :amount="15" title="满减券" type="success" />
<see-coupon :amount="30" title="限时券" type="warning" />
<see-coupon :amount="5" title="已优惠券" type="error" />
```

## 状态

- 通过 `status` 控制状态：`available`（可领取）、`received`（已领取，按钮变文案）、`used`（已使用，显示印章）、`expired`（已过期，显示印章 + 禁点击）。
- 未知的 `status` 回退为 `available`，未知的 `type` 回退为 `primary`。
- 禁用、已使用或已过期时，卡片带有 `aria-disabled="true"`，点击卡片不会触发 `onClick`。已领取时仍可点击卡片。

```html:line-numbers {}
<see-coupon :amount="10" title="可用券" status="available" />
<see-coupon :amount="10" title="已领取" status="received" />
<see-coupon :amount="20" title="已使用" status="used" />
<see-coupon :amount="30" title="已过期" status="expired" />
```

## 右上角标签

- 通过 `tag` 设置右上角小标签文字。

```html:line-numbers {}
<see-coupon :amount="10" title="限时抢购券" tag="限时" type="warning" />
```

## 事件

- `onClick` 点击整张卡片触发。禁用、已使用或已过期时不触发。卡片同时响应 `click` 与 `tap`；H5 上同一次点击若两个事件都触发，50ms 内只处理一次。回调里的 `status` 是规范化后的状态。
- `onButtonClick` 点击按钮触发（仅在 `status` 为 `'available'` 且未禁用时触发）。按钮同时响应 `click` 与 `tap`，并阻止冒泡，因此不会触发卡片的 `onClick`。H5 上同一次点击在 50ms 内只处理一次。

## 键盘与无障碍

内置操作按钮带有 `role="button"`、`aria-disabled` 和 `tabindex`。可领取且未禁用时 `tabindex` 为 `0`；禁用、已领取、已使用或已过期时 `tabindex` 为 `-1`，按钮移出 Tab 顺序，且 `aria-disabled` 为 `true`。

H5 下，在按钮上按 Enter 或 Space 会激活按钮，效果与点击相同，并阻止 Space 滚动页面。按键重复（`repeat`）会被忽略。自定义 `button` 插槽会替换内置按钮，上述键盘处理只作用于内置按钮。

```html:line-numbers {}
<see-coupon :amount="15" title="点击领取" @on-click="onClick" @on-button-click="onButtonClick" />

<script lang="ts" setup>
const onClick = (payload) => console.log('点击卡片', payload)
const onButtonClick = (payload) => console.log('点击按钮', payload)
</script>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| amount | 主金额。`NaN` 或 `Infinity` 显示为空；`null` 或 `undefined` 显示为空 | `string \| number` | `''` |
| unit | 金额单位前缀。`null`、`undefined`、`NaN` 或 `Infinity` 显示为空 | `string` | `'¥'` |
| discountText | 折扣文案（优先于 amount） | `string` | `''` |
| condition | 使用条件 | `string` | `''` |
| title | 主标题。`null`、`undefined`、`NaN` 或 `Infinity` 显示为空 | `string` | `''` |
| description | 描述。`null`、`undefined`、`NaN` 或 `Infinity` 显示为空 | `string` | `''` |
| validDate | 有效期文案。`null`、`undefined`、`NaN` 或 `Infinity` 显示为空 | `string` | `''` |
| buttonText | 按钮文字；为空时使用语言包：中文「立即领取」，英文「Claim Now」。`null`、`undefined`、`NaN` 或 `Infinity` 视为空 | `string` | `''` |
| isDisabled | 是否禁用 | `boolean` | `false` |
| status | 状态。未知值回退为 `available` | `'available' \| 'received' \| 'used' \| 'expired'` | `'available'` |
| type | 主题色。未知值回退为 `primary` | `'primary' \| 'warning' \| 'success' \| 'error'` | `'primary'` |
| tag | 右上角小标签文字。`null`、`undefined`、`NaN` 或 `Infinity` 显示为空 | `string` | `''` |

### Events

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| onClick | 点击整张卡片。禁用、已使用或已过期时不触发 | `{ amount, status }` |
| onButtonClick | 点击按钮，或在 H5 下按 Enter / Space 激活按钮。仅在可领取且未禁用时触发 | `{ amount, status }` |

### Slots

| 名称 | 说明 |
| --- | --- |
| amount | 自定义金额区 |
| title | 自定义标题 |
| description | 自定义描述 |
| button | 自定义按钮 |
| stamp | 自定义印章图案 |
