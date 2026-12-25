---
layout: doc
outline: deep
title: CartBar
titleTemplate: SeeYouUI - CartBar
description: SeeYouUI seeCartBar cart bottom bar
iframeSrc: /pages/seeCartBar/index
---

# CartBar

Cart bottom bar: select all, total amount, selected count and checkout button. In edit mode it switches to a delete button. Supports fixed bottom placement and safe-area insets.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Basic Usage

```vue
<template>
  <see-cart-bar
    v-model:is-checked-all="all"
    :checked-count="2"
    :total-price="148.5"
    @onCheckout="onCheckout"
  />
</template>

<script setup>
import { ref } from 'vue'
const all = ref(false)
const onCheckout = () => console.log('checkout')
</script>
```

## Edit Mode

```vue
<template>
  <see-cart-bar is-edit :checked-count="1" @onDelete="onDelete" />
</template>

<script setup>
const onDelete = () => console.log('delete')
</script>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| isCheckedAll | `boolean` | `false` | Select-all state (v-model:is-checked-all) |
| checkedCount | `number` | `0` | Number of selected items; 0 disables checkout/delete |
| totalPrice | `number \| string` | `0` | Total amount. A string is parsed with parseFloat; a value that is not a finite number is shown as 0. Always shown with two decimal places |
| currency | `string` | `'¥'` | Currency symbol |
| isEdit | `boolean` | `false` | Edit (manage) mode: hides the total and shows the delete button |
| checkoutText | `string` | `''` | Checkout button text. Empty uses the locale pack: `结算` in Chinese, `Checkout` in English. When the selected count is greater than 0, `(count)` is appended |
| deleteText | `string` | `''` | Delete button text. Empty uses the locale pack: `删除` in Chinese, `Delete` in English |
| isDisabled | `boolean` | `false` | Disable checkout/delete |
| isFixed | `boolean` | `true` | Fix to the bottom |
| isSafeArea | `boolean` | `true` | Adapt to the bottom safe area |
| zIndex | `number` | `100` | z-index when fixed |
| ariaLabel | `string` | `''` | Accessible label. Empty uses the locale pack: `购物车结算栏` in Chinese, `Cart bar` in English |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| update:isCheckedAll | `(value: boolean)` | Select-all changed (v-model:is-checked-all) |
| onCheckAll | `(value: boolean)` | Select all clicked |
| onCheckout | - | Checkout clicked (not fired when disabled or nothing selected) |
| onDelete | - | Delete clicked in edit mode (not fired when disabled or nothing selected) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| totalText | `string` | Total amount (2-decimal string) |
| toggleAll | `() => void` | Toggle select all |
