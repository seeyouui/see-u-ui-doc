---
layout: doc
outline: deep
title: OrderCard
titleTemplate: SeeYouUI - OrderCard
description: SeeYouUI seeOrderCard order list card
iframeSrc: /pages/seeOrderCard/index
---

# OrderCard

Order list card: shop name, order status, order number, item rows (image / title / spec / price / quantity), item count and total. The footer shows default actions per status and can be replaced with the `actions` slot.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Basic Usage

```vue
<template>
  <see-order-card
    shop-name="See Official Store"
    status="pending"
    order-no="20261218001"
    :items="items"
    @onAction="onAction"
  />
</template>

<script setup>
const items = [
  { title: 'See wireless earbuds', desc: 'White / Standard', price: 99, num: 1 },
  { title: 'See phone stand', desc: 'Black', price: 49.5, num: 2 }
]
const onAction = (action) => console.log(action)
</script>
```

## Custom Actions

```vue
<template>
  <see-order-card shop-name="See Official Store" status="completed" :items="items" total-price="188.00">
    <template #actions>
      <see-button size="small" is-hollow>After-sales</see-button>
    </template>
  </see-order-card>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| shopName | `string` | `''` | Shop name |
| status | `'pending' \| 'paid' \| 'shipped' \| 'completed' \| 'cancelled'` | `'pending'` | Order status |
| statusText | `string` | `''` | Custom status text. Empty uses the locale pack text for status: `Pending payment`, `To ship`, `To receive`, `Completed`, `Cancelled` in English, and `待付款`, `待发货`, `待收货`, `已完成`, `已取消` in Chinese |
| orderNo | `string` | `''` | Order number |
| items | `OrderCardItem[]` | `[]` | Items (`{ title, desc?, thumb?, price?, num? }`). A string price is parsed with parseFloat; a value that is not a finite number is shown as 0. The unit price always keeps two decimal places |
| totalPrice | `number \| string` | `''` | Total amount. Empty computes it from item price × quantity. A string is parsed with parseFloat; a value that is not a finite number is shown as 0. Always shown with two decimal places |
| currency | `string` | `'¥'` | Currency symbol |
| isActions | `boolean` | `true` | Show the footer actions |
| isDisabled | `boolean` | `false` | Disable clicks |
| ariaLabel | `string` | `''` | Accessible label. Empty joins the non-empty shop name, status text and order number with spaces |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| onClick | - | Card clicked |
| onItemClick | `(item: OrderCardItem, index: number)` | Item row clicked |
| onAction | `(action: string)` | Default action clicked (`cancel` / `pay` / `remind` / `logistics` / `confirm` / `review` / `delete` / `rebuy`) |

## Slots

| Name | Description |
|------|-------------|
| actions | Custom footer actions, scoped with `{ status }` |

## Expose

| Name | Type | Description |
|------|------|-------------|
| statusLabel | `string` | Current status text |
| totalNum | `number` | Total item count |
| totalAmount | `string` | Total amount (2-decimal string) |
