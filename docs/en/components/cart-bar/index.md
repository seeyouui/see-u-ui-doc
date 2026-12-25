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
| checkedCount | `number` | `0` | Number of selected items. Checkout and delete are disabled when the normalized count is 0. `NaN`, infinity, or a negative value is treated as 0, and a fractional value is floored. A numeric string is converted to a number |
| totalPrice | `number \| string` | `0` | Total amount. A string is parsed with parseFloat. A negative, `NaN`, infinite, or non-numeric value is shown as `0.00`. Always shown with two decimal places |
| currency | `string` | `'¥'` | Currency symbol. `null` or `undefined` is shown as empty |
| isEdit | `boolean` | `false` | Edit (manage) mode: hides the total and shows the delete button |
| checkoutText | `string` | `''` | Checkout button text. Empty uses the locale pack: `结算` in Chinese, `Checkout` in English. When the selected count is greater than 0, `(count)` is appended |
| deleteText | `string` | `''` | Delete button text. Empty uses the locale pack: `删除` in Chinese, `Delete` in English |
| isDisabled | `boolean` | `false` | Whether disabled. Checkout and delete do not fire, and select-all toggles are ignored |
| isFixed | `boolean` | `true` | Fix to the bottom |
| isSafeArea | `boolean` | `true` | Adapt to the bottom safe area |
| zIndex | `number` | `100` | z-index when fixed |
| ariaLabel | `string` | `''` | Accessible label. Empty uses the locale pack: `购物车结算栏` in Chinese, `Cart bar` in English |

## Keyboard and accessibility

The select-all control has `role="checkbox"` and `aria-disabled`. The checkout and delete buttons have `role="button"`. Their `tabindex` is `0` unless disabled, when it is `-1`, so a disabled control is removed from the tab order. Checkout and delete are disabled when the component is disabled or the normalized selected count is 0.

On H5, Enter or Space on the select-all control, the checkout button, or the delete button runs that action. Space does not scroll the page, and repeated keydown events are ignored. Keyboard activation is also ignored when the control is disabled.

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
