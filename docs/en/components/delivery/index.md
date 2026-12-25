---
layout: doc
outline: deep
title: Delivery
titleTemplate: SeeYouUI - Delivery
description: SeeYouUI seeDelivery delivery method selector
iframeSrc: /pages/seeDelivery/index
---

# Delivery

Delivery method selector: a radio list of options such as express, local delivery and in-store pickup, showing a description and fee (a fee of 0 or less shows free), with per-option or whole-group disabled state.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Basic Usage

```vue
<template>
  <see-delivery v-model="delivery" :options="options" @onChange="onChange" />
</template>

<script setup>
import { ref } from 'vue'
const delivery = ref('express')
const options = [
  { value: 'express', label: 'Express', desc: 'Arrives in 1-3 days', fee: 8 },
  { value: 'local', label: 'Local delivery', desc: 'Same day', fee: 5 },
  { value: 'pickup', label: 'In-store pickup', desc: 'Show the pickup code in store', fee: 0 },
  { value: 'cold', label: 'Cold chain', desc: 'Not available in your area', fee: 20, disabled: true }
]
const onChange = (value, option) => console.log(value, option)
</script>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| modelValue | `string \| number` | `''` | Selected delivery method (v-model) |
| options | `DeliveryOption[]` | `[]` | Delivery options (`{ value, label, desc?, fee?, disabled? }`). A string fee is parsed with parseFloat. A fee of 0, a negative fee, or a value that is not a finite number shows the free-delivery text. A fee greater than 0 shows the currency symbol and two decimal places |
| title | `string` | `''` | Title. Empty uses the locale pack text: `配送方式` in Chinese, `Delivery method` in English |
| isTitle | `boolean` | `true` | Show the title |
| currency | `string` | `'¥'` | Currency symbol |
| isDisabled | `boolean` | `false` | Disable the whole component |
| ariaLabel | `string` | `''` | Accessible label. Empty uses the title (the locale title text when title is also empty) |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| update:modelValue | `(value: string \| number)` | Selection changed (v-model) |
| onChange | `(value: string \| number, option: DeliveryOption)` | Selection changed (not fired when tapping the selected or a disabled option) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| selected | `DeliveryOption \| undefined` | Currently selected option |
