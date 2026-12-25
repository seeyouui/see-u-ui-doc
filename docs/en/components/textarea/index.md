---
layout: doc
outline: deep
title: Textarea
titleTemplate: SeeYouUI - Textarea
description: SeeYouUI Component Library seeTextarea component
iframeSrc: /pages/seeTextarea/index
---

# Textarea

> Textarea component is used for multi-line text input. It supports auto height, word count, clear and other features.

## Platform Compatibility

| App(vue) | App(nvue) | H5 | Mini Program |
| :------: | :-------: | :-: | :----------: |
|    √     |     √     |  √  |      √       |

## Basic Usage

```html:line-numbers {}
<template>
  <seeTextarea v-model="value" placeholder="Please enter content" />
</template>

<script setup>
import { ref } from 'vue'

const value = ref('')
</script>
```

## Set Rows

Set the default display rows of the textarea via the `rows` property.

```html:line-numbers {}
<template>
  <seeTextarea v-model="value" :rows="5" placeholder="Textarea with 5 rows height" />
</template>

<script setup>
import { ref } from 'vue'

const value = ref('')
</script>
```

## Auto Height

Set the `isAutoHeight` property and the textarea height will automatically adjust based on content.

```html:line-numbers {}
<template>
  <seeTextarea
    v-model="value"
    placeholder="Enter content, height will adjust automatically"
    is-auto-height
  />
</template>

<script setup>
import { ref } from 'vue'

const value = ref('')
</script>
```

## Word Limit

Set the `isShowWordLimit` property to display word count. Must be used together with `maxlength`.

```html:line-numbers {}
<template>
  <seeTextarea
    v-model="value"
    placeholder="Please enter content"
    maxlength="200"
    is-show-word-limit
  />
</template>

<script setup>
import { ref } from 'vue'

const value = ref('')
</script>
```

## Clearable

Set the `isClearable` property to show a clear button for clearing input content with one click. The clear button has button semantics, an `aria-label`, and `tabindex` 0. Pressing the clear button prevents the textarea from blurring. On H5, pressing Enter or Space while the clear button is focused clears the value and prevents Space from scrolling the page. Repeated keydown events are ignored.

```html:line-numbers {}
<template>
  <seeTextarea
    v-model="value"
    placeholder="Clearable textarea"
    is-clearable
  />
</template>

<script setup>
import { ref } from 'vue'

const value = ref('Clearable content')
</script>
```

## Disabled and Readonly

Set disabled and readonly states via `isDisabled` and `isReadonly` properties.

```html:line-numbers {}
<template>
  <seeTextarea v-model="value" is-disabled placeholder="Disabled state" />
  <seeTextarea v-model="value" is-readonly placeholder="Readonly state" />
</template>

<script setup>
import { ref } from 'vue'

const value = ref('')
</script>
```

## Sizes

Set textarea size via `size` property. Supports `small`, `default`, `large`.

```html:line-numbers {}
<template>
  <seeTextarea v-model="value" size="small" placeholder="Small size" />
  <seeTextarea v-model="value" size="default" placeholder="Default size" />
  <seeTextarea v-model="value" size="large" placeholder="Large size" />
</template>
```

## Borderless Mode

Set `isBorder` to `false` to hide the textarea border.

```html:line-numbers {}
<template>
  <seeTextarea v-model="value" :is-border="false" placeholder="Borderless textarea" />
</template>
```

## Keyboard Confirm Key

Set the keyboard confirm button text via the `confirmType` property.

```html:line-numbers {}
<template>
  <seeTextarea v-model="value" confirm-type="done" placeholder="Confirm key is 'Done'" />
</template>
```

## API

### Props

| Parameter | Description | Type | Default | Optional Values | Platform |
| --------- | ----------- | ---- | ------- | --------------- | -------- |
| modelValue | Bound value (`v-model`). `null`, `undefined`, or `NaN` is treated as empty. A number or other non-string is shown as text | string | '' | - | - |
| placeholder | Placeholder text. Empty uses the locale pack: `请输入内容` in Chinese, `Please enter content` in English | string | '' | - | - |
| isDisabled | Whether disabled | boolean | false | - | - |
| isReadonly | Whether readonly | boolean | false | - | - |
| maxlength | Maximum input length (`-1` for unlimited). `NaN`, infinity, `null`, or a non-positive value is treated as unlimited. A fractional value is floored. Input is truncated to the normalized length | number | -1 | - | - |
| isShowWordLimit | Whether to show word count | boolean | false | - | - |
| rows | Default visible rows. When `isAutoHeight` is off, height is set from the normalized row count times 24 px. `NaN`, infinity, or a value smaller than 1 falls back to 3. A fractional value is floored | number | 3 | - | - |
| isAutoHeight | Whether to auto-grow height | boolean | false | - | - |
| isBorder | Whether to show border | boolean | true | - | - |
| isFocus | Whether to auto-focus | boolean | false | - | - |
| isClearable | Whether to show clear button | boolean | false | - | - |
| size | Size | string | 'default' | 'small' / 'default' / 'large' | - |
| name | Form field name | string | '' | - | - |
| inputStyle | Custom inline style for the inner textarea | `CSSProperties` | `{}` | - | - |
| confirmType | Keyboard confirm button label | string | 'return' | 'return' / 'send' / 'search' / 'next' / 'go' | Mini Program / App |

### Events

| Event | Description | Callback Parameters | Platform |
| ----- | ----------- | ------------------- | -------- |
| onInput | Triggered on input | `(value: string) => void` | - |
| onFocus | Triggered on focus | `(event: TextareaInputEvent) => void` | - |
| onBlur | Triggered on blur | `(event: TextareaInputEvent) => void` | - |
| onClear | Triggered when clear button is clicked | `() => void` | - |
| onChange | Triggered when value changes (on blur) | `(value: string) => void` | - |
| onConfirm | Triggered when keyboard confirm button is pressed | `(value: string) => void` | Mini Program |
| onKeyboardHeightChange | Triggered when soft keyboard height changes | `(height: number) => void` | Mini Program / App |
| onLineChange | Triggered when line count changes | `(lines: number) => void` | - |
| update:modelValue | `v-model` update event | `(value: string) => void` | - |

### TextareaInputEvent

`onFocus` and `onBlur` forward the textarea focus or blur event as-is.

| Field | Description |
|-------|-------------|
| detail.value | Current input value |

### Expose

Accessible via component `ref`:

| Property / Method | Description | Type |
| ----------------- | ----------- | ---- |
| getValue | Get the current text value | `() => string` |
| setValue | Programmatically set the text value (emits `update:modelValue`) | `(value: string) => void` |
| clear | Clear the current value | `() => void` |
| isDisabled | Check whether currently disabled (including parent Form state) | `() => boolean` |
| isFocused | Check whether currently focused | `() => boolean` |
| validateStatus | Current form validation status | `Ref<'success' \| 'error' \| 'validating' \| ''>` |
| validateMessage | Current form validation message | `Ref<string>` |

### Cross-Platform Notes

- **WeChat Mini Program / App**: `confirmType` defaults to `'return'` (newline); set to `'send'` or `'search'` when needed. Use `onKeyboardHeightChange` to adjust fixed bottom bars when the soft keyboard opens.
- **H5**: Both `rows` and `isAutoHeight` control textarea height; pair `maxlength` with `isShowWordLimit` for long-form fields.
