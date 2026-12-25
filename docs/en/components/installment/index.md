---
layout: doc
outline: deep
title: Installment
titleTemplate: SeeYouUI - Installment
description: SeeYouUI seeInstallment installment selector
iframeSrc: /pages/seeInstallment/index
---

# Installment

Installment selector: shows the installment amount and several installment plans, calculates the amount due per period and the fee, and supports an interest-free badge, selected state (v-model) and a confirm button. Commonly used at checkout, on product details and for bill installments.

## Platform Compatibility

| `App(vue)` | `App(nvue)` |  H5  |  Mini Program  |
| `:-------:` | `:--------:` | :--: | :------------: |
| `✅` | `✅` |  ✅  |       ✅       |

## Basic Usage

```vue
<template>
  <see-installment
    v-model="periods"
    :amount="1200"
    :plans="plans"
    @onChange="onChange"
    @onConfirm="onConfirm"
  />
</template>

<script setup>
import { ref } from 'vue'

const periods = ref(3)
const plans = [
  { periods: 3 },
  { periods: 6, feeRate: 0.045 },
  { periods: 12, feeRate: 0.075 }
]
const onChange = (value, option) => console.log('change', value, option)
const onConfirm = (value, option) => console.log('confirm', value, option)
<\/script>
```

For each plan the fee is the installment amount times the fee rate, and the amount per period is (installment amount + fee) / periods. Both are rounded to the number of decimals given by decimals. A plan without feeRate uses the component feeRate. Plans with a fee of 0 show an interest-free badge.

Tapping a plan emits update:modelValue and onChange with the periods and the calculated plan object. Tapping the currently selected plan again does not emit again. Tapping the confirm button emits onConfirm with the same parameters.

## Number Rules

- amount is clamped to 0 or more; a value that is not a finite number (such as NaN or Infinity) is treated as 0.
- feeRate and a plan feeRate are clamped to 0 or more; a value that is not a finite number is treated as 0.
- decimals is floored and clamped between 0 and 4; a value that is not a finite number falls back to 2.
- A plan periods value is floored; periods below 1, periods that are not finite numbers, and periods that duplicate an earlier plan are ignored. When plans is not an array it is treated as an empty list. When no valid plan remains, "No installment plans" is shown and the confirm button is hidden.
- When modelValue matches no valid plan, the first valid plan is selected.

## Shared Fee Rate and Customization

```vue
<template>
  <see-installment :amount="999" :fee-rate="0.02" />
  <see-installment :amount="100" currency="$" :decimals="0" :plans="[{ periods: 2, label: 'Recommended' }]" title="Pay later" confirm-text="Continue" />
</template>
```

When plans is not passed, three plans of 3, 6 and 12 periods are provided by default.

## Hiding Confirm and Disabling

```vue
<template>
  <see-installment :amount="600" :is-show-confirm="false" />
  <see-installment :amount="600" :model-value="6" is-disabled />
</template>
```

When isDisabled is true, plans cannot be switched and the confirm button cannot be tapped.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `amount` | `number` | `0` | Installment amount. Clamped to 0 or more; a value that is not a finite number is treated as 0 |
| `plans` | `InstallmentPlan[]` | `[{ periods: 3 }, { periods: 6 }, { periods: 12 }]` | Installment plans, each with periods and optional feeRate and label; invalid or duplicate periods are ignored |
| `feeRate` | `number` | `0` | Default fee rate (used when a plan has no feeRate). Clamped to 0 or more; a value that is not a finite number is treated as 0 |
| `modelValue` | `number` | `0` | Currently selected periods (v-model); the first valid plan is selected when it matches no valid plan |
| `currency` | `string` | `'¥'` | Currency symbol |
| `decimals` | `number` | `2` | Decimal places of amounts. Floored and clamped between 0 and 4; a value that is not a finite number falls back to 2 |
| `title` | `string` | `''` | Title; uses the built-in text when empty |
| `confirmText` | `string` | `''` | Confirm button text; uses the built-in text when empty |
| `isShowConfirm` | `boolean` | `true` | Whether to show the confirm button |
| `isDisabled` | `boolean` | `false` | Whether to disable selection and confirm |
| `ariaLabel` | `string` | `''` | Accessibility label; joined from the title and installment amount with a space when empty |

## InstallmentOption

`onChange`, `onConfirm`, and the exposed `options` use the calculated plan.

| Field | Type | Description |
|-------|------|-------------|
| periods | `number` | Installment periods, floored from the plan periods |
| monthly | `number` | Amount due per period: (installment amount + fee) / periods, rounded to the decimals given by decimals |
| fee | `number` | Total fee: installment amount × fee rate, rounded to the decimals given by decimals |
| feeRate | `number` | Fee rate actually used. A plan without feeRate uses the component feeRate. The rate is clamped to be at least 0, and a value that cannot be converted to a finite number is treated as 0 |
| free | `boolean` | True when the fee is less than or equal to 0. The plan then shows an interest-free badge |
| label | `string` | Plan description. An empty string when the plan has no label |

## Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `update:modelValue` | `periods: number` | Emitted when the selected plan changes (v-model) |
| `onChange` | `periods: number, option: InstallmentOption` | Emitted when another plan is tapped; option is the calculated plan |
| `onConfirm` | `periods: number, option: InstallmentOption` | Emitted when the confirm button is tapped (not emitted when disabled) |

## Expose

| Name | Type | Description |
|------|------|-------------|
| `selected` | `number` | Currently selected periods (first valid plan when unmatched, 0 when there is no plan) |
| `options` | `InstallmentOption[]` | Calculated valid plans |
