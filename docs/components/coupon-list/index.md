---
layout: doc
outline: deep
title: CouponList 优惠券列表
titleTemplate: SeeYouUI - CouponList 优惠券列表
description: SeeYouUI 组件库 SeeCouponList 优惠券列表
iframeSrc: /pages/seeCouponList/index
---

# CouponList 优惠券列表

> 优惠券列表。可用/不可用分组切换、选中、空状态，内嵌 SeeCoupon 卡片，适用于结算页选券。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-coupon-list v-model="chosenId" :coupons="coupons" :disabled-coupons="disabledCoupons" @on-change="onChange" />
```

- 可用券行带 `role="radio"` / `aria-checked`；Tab 带 `aria-controls` 关联面板。

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| v-model / model-value | 当前选中优惠券 id | `string \| number` | `''` |
| coupons | 可用优惠券 | `CouponListItem[]` | `[]` |
| disabled-coupons | 不可用优惠券 | `CouponListItem[]` | `[]` |
| enabled-title | 可用 tab 文案 | `string` | `可使用` |
| disabled-title | 不可用 tab 文案 | `string` | `不可用` |
| is-show-count | 显示数量 | `boolean` | `true` |
| is-switchable | 是否可切换选中 | `boolean` | `true` |
| empty-text | 空状态文案 | `string` | `暂无优惠券` |
| aria-label | 无障碍标签；为空时使用「优惠券列表」 | `string` | `''` |

### CouponListItem

| 字段 | 说明 | 类型 |
|------|------|------|
| id | 唯一标识 | `string \| number` |
| amount / unit / discountText | 金额相关 | 同 SeeCoupon |
| condition / title / description / validDate | 文案 | `string` |
| status / type / tag | 状态与主题 | 同 SeeCoupon |
| reason | 不可用原因 | `string` |

### Events

| 事件名 | 说明 | 回调参数 |
|------|------|------|
| update:modelValue | `v-model` 更新。选中可用券时参数为该券 `id`；再次点击已选券时参数为 `''` | `(value: string \| number)` |
| on-change | 选中变化（再次点击已选项可取消） | `(item: CouponListItem \| null, index: number)` |
| on-click-coupon | 点击可用券 | `(item: CouponListItem, index: number)` |
| on-click-disabled | 点击不可用券 | `(item: CouponListItem, index: number)` |

### Slots

| 名称 | 说明 |
|------|------|
| empty | 可用列表空状态 |
| disabled-empty | 不可用列表空状态 |
