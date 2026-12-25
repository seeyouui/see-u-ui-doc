---
layout: doc
outline: deep
title: OrderCard 订单卡片
titleTemplate: SeeYouUI - OrderCard 订单卡片
description: SeeYouUI 组件库 seeOrderCard 订单卡片组件
iframeSrc: /pages/seeOrderCard/index
---

# OrderCard 订单卡片

订单列表卡片：店铺名、订单状态、订单号、商品行（图片/标题/规格/单价/数量）、件数与合计金额，底部操作区默认按状态给出按钮并支持 `actions` 插槽自定义。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-order-card
    shop-name="See 官方旗舰店"
    status="pending"
    order-no="20261218001"
    :items="items"
    @onAction="onAction"
  />
</template>

<script setup>
const items = [
  { title: 'See 无线蓝牙耳机', desc: '白色 / 标准版', price: 99, num: 1 },
  { title: 'See 手机支架', desc: '黑色', price: 49.5, num: 2 }
]
const onAction = (action) => console.log(action)
</script>
```

## 自定义操作区

```vue
<template>
  <see-order-card shop-name="See 官方旗舰店" status="completed" :items="items" total-price="188.00">
    <template #actions>
      <see-button size="small" is-hollow>申请售后</see-button>
    </template>
  </see-order-card>
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| shopName | `string` | `''` | 店铺名称 |
| status | `'pending' \| 'paid' \| 'shipped' \| 'completed' \| 'cancelled'` | `'pending'` | 订单状态 |
| statusText | `string` | `''` | 自定义状态文案；为空时按 status 使用语言包文案：中文依次为「待付款」「待发货」「待收货」「已完成」「已取消」，英文依次为 `Pending payment`、`To ship`、`To receive`、`Completed`、`Cancelled` |
| orderNo | `string` | `''` | 订单号 |
| items | `OrderCardItem[]` | `[]` | 商品列表（`{ title, desc?, thumb?, price?, num? }`）。price 为字符串时按 parseFloat 解析，无法转成有限数字时按 0 显示；单价始终保留两位小数 |
| totalPrice | `number \| string` | `''` | 合计金额；为空时按商品单价 × 数量计算。字符串按 parseFloat 解析，无法转成有限数字时按 0 显示；始终保留两位小数 |
| currency | `string` | `'¥'` | 货币符号 |
| isActions | `boolean` | `true` | 是否显示底部操作区 |
| isDisabled | `boolean` | `false` | 是否禁用点击 |
| ariaLabel | `string` | `''` | 无障碍标签；为空时由店铺名、状态文案与订单号中的非空项以空格拼接 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| onClick | - | 点击卡片 |
| onItemClick | `(item: OrderCardItem, index: number)` | 点击商品行 |
| onAction | `(action: string)` | 点击默认操作按钮（`cancel` / `pay` / `remind` / `logistics` / `confirm` / `review` / `delete` / `rebuy`） |

## Slots

| 名称 | 说明 |
|------|------|
| actions | 自定义底部操作区，作用域参数 `{ status }` |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| statusLabel | `string` | 当前状态文案 |
| totalNum | `number` | 商品总件数 |
| totalAmount | `string` | 合计金额（两位小数字符串） |
