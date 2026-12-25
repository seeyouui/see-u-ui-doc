---
layout: doc
outline: deep
title: CouponCell 优惠券单元格
titleTemplate: SeeYouUI - CouponCell 优惠券单元格
description: SeeYouUI 组件库 SeeCouponCell 优惠券单元格
iframeSrc: /pages/seeCouponCell/index
---

# CouponCell 优惠券单元格

> 结算页优惠券入口单元格。展示已选优惠或可用数量，点击可打开 CouponList；与 CouponList 的 coupons / chosenId 对齐。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 代码示例

### 有可用券（未选中）

```html:line-numbers {}
<see-coupon-cell :coupons="coupons" @on-click="openList" />
```

### 已选中

```html:line-numbers {}
<see-coupon-cell :coupons="coupons" :chosen-id="1" currency="¥" @on-click="openList" />
```

### 暂无可用

```html:line-numbers {}
<see-coupon-cell :coupons="[]" :editable="false" />
```


### 搭配 CouponList（弹层选择）

点击单元格打开底部 Popup，内嵌 CouponList；选中后回写 `chosen-id`。

```html:line-numbers {}
<see-coupon-cell
  :coupons="coupons"
  :chosen-id="chosenId"
  @on-click="showList = true"
/>
<see-popup v-model:show="showList" position="bottom" title="选择优惠券" is-show-header is-show-close-btn>
  <see-coupon-list v-model="chosenId" :coupons="coupons" :disabled-coupons="disabledCoupons" @on-change="showList = false" />
</see-popup>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| title | 左侧标题 | `string` | `优惠券` |
| editable | 是否可点击（显示箭头） | `boolean` | `true` |
| border | 是否显示下边框 | `boolean` | `true` |
| currency | 金额货币符号 | `string` | `¥` |
| coupons | 可用优惠券列表 | `CouponListItem[]` | `[]` |
| chosen-id | 当前选中优惠券 id | `string \| number` | `''` |
| empty-text | 无可用时右侧文案 | `string` | `暂无可用` |
| count-text | 有可用未选中文案，`{count}` 为占位 | `string` | `有 {count} 张可用` |
| aria-label | 无障碍标签 | `string` | `''` |

### Events

| 事件名 | 说明 |
|------|------|
| on-click | 点击单元格（editable 为 true 时） |

### Slots

| 名称 | 说明 |
|------|------|
| title | 自定义左侧标题 |
| value | 自定义右侧文案（作用域：text / selected / coupon） |
| extra | 自定义右侧区域（默认箭头） |
