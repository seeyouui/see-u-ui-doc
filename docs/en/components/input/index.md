---
layout: doc
outline: deep
title: Input
titleTemplate: SeeYouUI - Input
description: SeeYouUI Component Library seeInput component
iframeSrc: /pages/seeInput/index
---

# Input

> Input component is used for keyboard input content. It is the most basic form field wrapper. Supports text, password, number and other input types.

## Platform Compatibility

| App(vue) | App(nvue) | H5 | Mini Program |
| :------: | :-------: | :-: | :----------: |
|    √     |     √     |  √  |      √       |

## Basic Usage

```html:line-numbers {}
<template>
  <seeInput v-model="value" placeholder="Please enter content" />
</template>

<script setup>
import { ref } from 'vue'

const value = ref('')
</script>
```

## Input Types

Set input type via `type` property. Supports `text`, `number`, `password`, `digit`, `tel`, `idcard`.

When `type` is `number` or `digit`, the value is emitted as a number only when the input is a complete parseable number. An empty string, `-`, an intermediate value ending in a decimal point, and inputs such as `01` or `1.0` whose string form changes after conversion stay strings. The field keeps displaying those intermediate values.

```html:line-numbers {}
<template>
  <seeInput v-model="textValue" type="text" placeholder="Text input" />
  <seeInput v-model="numberValue" type="number" placeholder="Number input" />
  <seeInput v-model="passwordValue" type="password" placeholder="Password input" />
  <seeInput v-model="digitValue" type="digit" placeholder="Integer input" />
  <seeInput v-model="telValue" type="tel" placeholder="Phone input" />
</template>

<script setup>
import { ref } from 'vue'

const textValue = ref('')
const numberValue = ref('')
const passwordValue = ref('')
const digitValue = ref('')
const telValue = ref('')
</script>
```

## Password Input

Set `type="password"` to create a password input. Use the `isShowPassword` property to toggle password visibility.

```html:line-numbers {}
<template>
  <seeInput
    v-model="password"
    type="password"
    placeholder="Please enter password"
    is-show-password
  />
</template>

<script setup>
import { ref } from 'vue'

const password = ref('')
</script>
```

## Clearable

Set the `isClearable` property to show a clear button for clearing input content with one click.

```html:line-numbers {}
<template>
  <seeInput
    v-model="value"
    placeholder="Clearable input"
    is-clearable
  />
</template>

<script setup>
import { ref } from 'vue'

const value = ref('Clearable content')
</script>
```

## Word Limit

Set the `isShowWordLimit` property to display word count. Must be used together with `maxlength`.

```html:line-numbers {}
<template>
  <seeInput
    v-model="value"
    placeholder="Please enter content"
    maxlength="20"
    is-show-word-limit
  />
</template>

<script setup>
import { ref } from 'vue'

const value = ref('')
</script>
```

## Prefix and Suffix Icons

Set prefix and suffix icons via `prefixIcon` and `suffixIcon` properties.

```html:line-numbers {}
<template>
  <seeInput
    v-model="value"
    prefix-icon="search"
    placeholder="Search content"
  />
  <seeInput
    v-model="value"
    suffix-icon="calendar"
    placeholder="Select date"
  />
</template>
```

## Slot Usage

Use `prefix` and `suffix` slots to customize prefix and suffix content.

```html:line-numbers {}
<template>
  <seeInput v-model="value" placeholder="Please enter URL">
    <template #prefix>
      <text>https://</text>
    </template>
    <template #suffix>
      <text>.com</text>
    </template>
  </seeInput>
</template>
```

## Formatter

Format input content via the `formatter` property, for example phone numbers, bank card numbers, etc.

```html:line-numbers {}
<template>
  <seeInput
    v-model="phone"
    type="tel"
    placeholder="Please enter phone number"
    :formatter="formatPhone"
    maxlength="13"
  />
</template>

<script setup>
import { ref } from 'vue'

const phone = ref('')

const formatPhone = (value) => {
  // Phone number format: xxx xxxx xxxx
  const cleaned = value.replace(/\D/g, '')
  const match = cleaned.match(/^(\d{3})(\d{0,4})(\d{0,4})$/)
  if (match) {
    return [match[1], match[2], match[3]].filter(Boolean).join(' ')
  }
  return cleaned
}
</script>
```

## Sizes

Set input size via `size` property. Supports `small`, `default`, `large`.

```html:line-numbers {}
<template>
  <seeInput v-model="value" size="small" placeholder="Small size" />
  <seeInput v-model="value" size="default" placeholder="Default size" />
  <seeInput v-model="value" size="large" placeholder="Large size" />
</template>
```

## Disabled and Readonly

Set disabled and readonly states via `isDisabled` and `isReadonly` properties.

```html:line-numbers {}
<template>
  <seeInput v-model="value" is-disabled placeholder="Disabled state" />
  <seeInput v-model="value" is-readonly placeholder="Readonly state" />
</template>
```

## Borderless Mode

Set `isBorder` to `false` to hide the input border.

```html:line-numbers {}
<template>
  <seeInput v-model="value" :is-border="false" placeholder="Borderless input" />
</template>
```

## API

### Props

| Parameter | Description | Type | Default | Optional Values | Platform |
| --------- | ----------- | ---- | ------- | --------------- | -------- |
| modelValue | Bound value (`v-model`). `null`, `undefined`, or `NaN` is shown as empty, and `NaN` is not displayed | string \| number | '' | - | - |
| type | Input type | string | 'text' | 'text' / 'number' / 'password' / 'digit' / 'tel' / 'idcard' | - |
| placeholder | Placeholder text. Empty uses the locale pack: `请输入` in Chinese, `Please enter` in English | string | '' | - | - |
| isDisabled | Whether disabled | boolean | false | - | - |
| isReadonly | Whether readonly | boolean | false | - | - |
| isClearable | Whether to show clear button | boolean | false | - | - |
| maxlength | Maximum input length. `NaN`, infinity, or a value of 0 or less means unlimited (default `-1`); a fractional value is floored. The limit is also applied by character count to `number` and `digit` input, and when a `formatter` is used | number | -1 | - | - |
| isShowWordLimit | Whether to show word count | boolean | false | - | - |
| prefixIcon | Prefix icon | string | '' | - | - |
| suffixIcon | Suffix icon | string | '' | - | - |
| size | Size | string | 'default' | 'small' / 'default' / 'large' | - |
| isBorder | Whether to show border | boolean | true | - | - |
| isFocus | Whether to auto-focus | boolean | false | - | - |
| inputStyle | Custom inline style for the inner input | `CSSProperties` | `{}` | - | - |
| name | Form field name | string | '' | - | - |
| formatter | Input formatter function. A `null` or `undefined` return is shown as an empty string; if it throws, the raw value is shown | `(value: string) => string` | - | - | - |
| parser | Parser function to reverse `formatter` | `(value: string) => string` | - | - | - |
| isShowPassword | Whether to show password visibility toggle | boolean | false | - | - |
| autocomplete | Native autocomplete attribute | string | 'off' | - | H5 only |

### Events

| Event | Description | Callback Parameters | Platform |
| ----- | ----------- | ------------------- | -------- |
| onInput | Triggered on input | `(value: string \| number) => void` | - |
| onFocus | Triggered on focus | `(event: InputEvent) => void` | - |
| onBlur | Triggered on blur | `(event: InputEvent) => void` | - |
| onClear | Triggered when clear button is clicked | `() => void` | - |
| onChange | Triggered when value changes (on blur) | `(value: string \| number) => void` | - |
| onConfirm | Triggered when keyboard confirm button is pressed | `(value: string \| number) => void` | Mini Program |
| onKeyboardHeightChange | Triggered when soft keyboard height changes | `(height: number) => void` | Mini Program / App |
| update:modelValue | `v-model` update event | `(value: string \| number) => void` | - |

### InputEvent

`onFocus` and `onBlur` forward the input focus or blur event as-is.

| Field | Description |
|-------|-------------|
| detail.value | Current input value |

### Slots

| Slot | Description |
| ---- | ----------- |
| prefix | Content at the beginning of the input |
| suffix | Content at the end of the input |

### Expose

Accessible via component `ref`:

| Property / Method | Description | Type |
| ----------------- | ----------- | ---- |
| focus | Programmatically focus the input | `() => void` |
| blur | Programmatically blur the input | `() => void` |
| validateStatus | Current form validation status | `Ref<'success' \| 'error' \| 'validating' \| ''>` |
| validateMessage | Current form validation message | `Ref<string>` |

### Cross-Platform Notes

- **H5**: Supports `autocomplete` to control browser autofill; combine `type="password"` with `isShowPassword` to toggle password visibility.
- **WeChat Mini Program / App**: Supports `onKeyboardHeightChange` to track soft keyboard height; `type="idcard"` and `type="digit"` open native numeric/ID keyboards.

## Action Buttons

The clear button and the password toggle are `role="button"` with `tabindex` `0` and an accessible label: the clear button uses "Clear", and the password toggle uses "Show password" while hidden and "Hide password" while visible. The password toggle sets `aria-pressed` to `true` when the password is visible, and `false` otherwise.

On H5, pressing Enter or Space while one of these buttons is focused clears the input or toggles password visibility, and prevents Space from scrolling the page. Repeated keydown events are ignored. Pressing these buttons prevents the input from blurring, so the clear button is not removed before the click.

Clear and password toggle do nothing when the input is disabled or readonly, including when that state comes from a parent Form.
