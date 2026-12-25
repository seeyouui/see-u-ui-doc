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
- A value above `max` becomes the string form of `max`. A value below `min` becomes the string form of `min`. `max` or `min` is ignored when it is an empty string, `null`, `undefined`, `NaN`, infinite, non-numeric, or negative.
- An external `modelValue` is sanitized for display: non-digit characters are removed, only the first decimal point is kept, and extra leading zeros are removed (`007` becomes `7`, `00.5` becomes `0.5`; a lone `0` and `0.x` are kept). A value that starts with a decimal point is prefixed with `0`. `null`, `undefined`, `NaN`, or infinity is shown as empty. Delete and confirm use this sanitized value.
- `decimals` falls back to `2` when it is `null`, an empty string, `NaN`, infinite, or negative, and a fractional value is floored.
- Disabled and readonly are inherited from a parent Form.
- When `isReadonly` is set, the keyboard can still open unless the field is also disabled. Readonly or disabled input does not change the value.
- Closing the keyboard emits `onBlur` and `onConfirm`.

## Keyboard and accessibility

The field has `role="textbox"`, `aria-disabled`, and `aria-readonly`. Its `tabindex` is `0` unless it is disabled, when it is `-1`. The clear button has `role="button"` and `tabindex="0"`.

On H5, Enter or Space on the field opens the keyboard, and Enter or Space on the clear button clears the value. Space does not scroll the page, and repeated keydown events are ignored. If tap and click both fire for the same clear on H5, it is handled only once within 50ms. Opening the keyboard again while it is already open does not emit `onFocus` again.

An empty placeholder uses the locale pack: `请输入金额` in Chinese and `Enter amount` in English. An empty keyboard title uses `输入金额` in Chinese and `Enter amount` in English.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| modelValue / v-model | `string` | `''` | Amount string. Before display, non-digit characters and extra decimal points are removed, and extra leading zeros are removed |
| currency | `string` | `'¥'` | Currency symbol |
| decimals | `number` | `2` | Maximum decimal places. An invalid or negative value falls back to `2`, and a fractional value is floored |
| max | `string \| number` | `''` | Maximum. An empty string, an invalid value, or a negative value means no limit |
| min | `string \| number` | `''` | Minimum. An empty string, an invalid value, or a negative value means no limit |
| placeholder | `string` | `''` | Placeholder. Empty uses the locale pack |
| size | `'small' \| 'default' \| 'large'` | `'default'` | Size |
| isDisabled | `boolean` | `false` | Whether disabled. Also disabled when a parent Form is disabled |
| isReadonly | `boolean` | `false` | Whether readonly. The keyboard can still open unless also disabled. Also readonly when a parent Form is readonly |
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
