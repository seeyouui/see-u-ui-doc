---
layout: doc
outline: deep
title: AmountInput
titleTemplate: SeeYouUI - AmountInput
description: SeeYouUI seeAmountInput amount input
iframeSrc: /pages/seeAmountInput/index
---

# AmountInput

Amount input. By default it opens the built-in `SeeNumberKeyboard` in decimal mode. Supports a currency symbol, decimal places, min/max, and clearing. The value is a string and accepts digits plus one decimal point.

## Basic Usage

```vue
<template>
  <see-amount-input v-model="amount" is-clearable />
</template>
```

## Currency And Maximum

```vue
<template>
  <see-amount-input v-model="amount" currency="$" :max="99.99" :decimals="2" />
</template>
```

## Input Rules

- A decimal point on an empty value becomes `0.`. The point is ignored if one already exists or if `decimals <= 0`.
- If the current value is `0`, the next digit replaces that `0`.
- A digit that would exceed `decimals` is ignored.
- A value above `max` becomes the string form of `max`. A value below `min` becomes the string form of `min`. An empty string for `max` or `min` means no limit.
- When `isReadonly` is set, the keyboard can still open unless the field is also disabled. Readonly or disabled input does not change the value.
- Closing the keyboard emits `onBlur` and `onConfirm`.

An empty placeholder uses the locale pack: `请输入金额` in Chinese and `Enter amount` in English. An empty keyboard title uses `输入金额` in Chinese and `Enter amount` in English.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| modelValue / v-model | `string` | `''` | Amount string. Digits and one decimal point |
| currency | `string` | `'¥'` | Currency symbol |
| decimals | `number` | `2` | Maximum decimal places |
| max | `string \| number` | `''` | Maximum. Empty string means no limit |
| min | `string \| number` | `''` | Minimum. Empty string means no limit |
| placeholder | `string` | `''` | Placeholder. Empty uses the locale pack |
| size | `'small' \| 'default' \| 'large'` | `'default'` | Size |
| isDisabled | `boolean` | `false` | Whether disabled |
| isReadonly | `boolean` | `false` | Whether readonly. The keyboard can still open unless also disabled |
| isClearable | `boolean` | `false` | Whether to show the clear control |
| isKeyboard | `boolean` | `true` | Whether to use the built-in bottom number keyboard in decimal mode |
| keyboardTitle | `string` | `''` | Keyboard title. Empty uses the locale pack |
| ariaLabel | `string` | `''` | Accessible label. Empty uses the placeholder |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| update:modelValue | `(value: string)` | v-model update |
| onChange | `(value: string)` | Amount changed |
| onFocus | - | Fired when the keyboard opens |
| onBlur | - | Fired when the keyboard closes |
| onClear | - | Fired when cleared |
| onConfirm | `(value: string)` | Fired when the keyboard closes, with the current value |

## Expose

| Method | Signature | Description |
|--------|-----------|-------------|
| openKeyboard | `() => void` | Open the number keyboard. Does nothing when disabled or when `isKeyboard=false` |
| closeKeyboard | `() => void` | Close the number keyboard |
| clear | `() => void` | Clear the value. Does nothing when disabled or readonly |
