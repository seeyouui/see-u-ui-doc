---
layout: doc
outline: deep
title: PayMethod
titleTemplate: SeeYouUI - PayMethod
description: SeeYouUI seePayMethod payment method selector
iframeSrc: /pages/seePayMethod/index
---

# PayMethod

Payment method selector: a radio list showing each method's icon, name, description and tag, with per-option or whole-group disabled state. Common on checkout and order confirmation pages.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Basic Usage

```vue
<template>
  <see-pay-method v-model="method" :options="options" @onChange="onChange" />
</template>

<script setup>
import { ref } from 'vue'
const method = ref('wechat')
const options = [
  { value: 'wechat', label: 'WeChat Pay', icon: 'W', tag: 'Recommended' },
  { value: 'alipay', label: 'Alipay', icon: 'A' },
  { value: 'balance', label: 'Balance', icon: 'B', desc: 'Available ¥128.00' },
  { value: 'card', label: 'Bank card', icon: 'C', desc: 'No bank card linked', disabled: true }
]
const onChange = (value, option) => console.log(value, option)
</script>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| modelValue | `string \| number` | `''` | Selected payment method (v-model) |
| options | `PayMethodOption[]` | `[]` | Payment options (`{ value, label, desc?, icon?, iconUrl?, tag?, disabled? }`) |
| title | `string` | `''` | Title. Empty uses the locale pack: `支付方式` in Chinese, `Payment method` in English |
| isTitle | `boolean` | `true` | Show the title |
| isDisabled | `boolean` | `false` | Disable the whole component |
| ariaLabel | `string` | `''` | Accessible label. Empty uses the resolved title (`title` or the locale title) |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| update:modelValue | `(value: string \| number)` | Selection changed (v-model) |
| onChange | `(value: string \| number, option: PayMethodOption)` | Selection changed (not fired when tapping the selected or a disabled option) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| selected | `PayMethodOption \| undefined` | Currently selected option |
