---
layout: doc
outline: deep
title: Code
titleTemplate: SeeYouUI - Code
description: SeeYouUI Component Library seeCode component
iframeSrc: /pages/seeCode/index
---

# Code

> A verification code input component that supports custom length, type, mask mode, cursor animation, and more.
>
> - Supports custom verification code length
> - Supports box, line, and bottom styles
> - Supports password mask mode
> - Supports cursor blinking animation
> - Supports custom keyboard type

::: warning Notice
This component may have slight behavioral differences across platforms. Please refer to the actual rendered result.
:::

## Platform Differences

| App (vue) | App (nvue) | H5  | Mini Program |
| --------- | ---------- | --- | ------------ |
| √         | √          | √   | √            |

## Basic Usage

- Bind the input value via `v-model`.
- Defaults to 4-digit verification code with auto-focus enabled.

```html:line-numbers {}
<see-code v-model="code" @on-complete="handleComplete" />

<script lang="ts" setup>
import { ref } from 'vue';
const code = ref('');

const handleComplete = (value) => {
  console.log('Verification code completed', value);
};
</script>
```

## 6-Digit Code

- Set the verification code length via `length`, which defaults to `4`.

```html:line-numbers {}
<see-code v-model="code" :length="6" @on-complete="handleComplete" />

<script lang="ts" setup>
import { ref } from 'vue';
const code = ref('');

const handleComplete = (value) => {
  console.log('Verification code completed', value);
};
</script>
```

## Different Types

- Set the input style via `type`, supporting `box` (box), `line` (baseline), and `bottom` (underline).

```html:line-numbers {}
<see-code v-model="code1" type="box" />
<see-code v-model="code2" type="line" />
<see-code v-model="code3" type="bottom" />

<script lang="ts" setup>
import { ref } from 'vue';
const code1 = ref('');
const code2 = ref('');
const code3 = ref('');
</script>
```

## Mask Mode

- Enable password mask mode by setting `isMask` to `true`. Input characters are displayed as dots.
- Suitable for scenarios where the verification code needs to be hidden.

```html:line-numbers {}
<see-code v-model="code" isMask />

<script lang="ts" setup>
import { ref } from 'vue';
const code = ref('');
</script>
```

## Cursor Animation

- Enable cursor blinking animation by setting `isCursor` to `true`, which is disabled by default.

```html:line-numbers {}
<see-code v-model="code" isCursor />

<script lang="ts" setup>
import { ref } from 'vue';
const code = ref('');
</script>
```

## Custom Gap

- Set the gap between input fields via `gap` in rpx, which defaults to `10`.

```html:line-numbers {}
<see-code v-model="code" :gap="20" />

<script lang="ts" setup>
import { ref } from 'vue';
const code = ref('');
</script>
```

## Input and paste

- Typed input is truncated to `length`. `onComplete` fires when the value reaches `length`.
- Pasted text is trimmed, filtered according to `keyboard`, and truncated to `length`. The pasted text is appended after the existing value, and the combined result is truncated to `length`, so existing characters are not replaced.
- While disabled or readonly, typing and pasting do not update the value.

## API

### Props

| Parameter | Description | Type | Default | Optional Values |
| --- | --- | --- | --- | --- |
| modelValue | Input value. A number is shown as a string, and `NaN` is shown as empty. `null` or `undefined` is treated as empty. An array is joined, ignoring `null` items. Other types are treated as empty. When `keyboard` is `number`, non-digit characters are removed. A value longer than the code length is truncated | `string` | `''` | - |
| length | Verification code length. `NaN`, infinity, `0`, a negative value, or `null` falls back to `4`. A fractional value is floored | `number` | `4` | - |
| isFocus | Whether to auto-focus | `boolean` | `true` | - |
| isDisabled | Whether disabled | `boolean` | `false` | - |
| isReadonly | Whether readonly | `boolean` | `false` | - |
| size | Size. An unknown value falls back to `default` | `'small' \| 'default' \| 'large'` | `'default'` | - |
| type | Input style type. An unknown value falls back to `box` | `'box' \| 'line' \| 'bottom'` | `'box'` | - |
| isMask | Whether to enable mask mode | `boolean` | `false` | - |
| gap | Gap between input fields (rpx). `NaN`, infinity, or a negative value falls back to `10` | `number` | `10` | - |
| name | Form field name | `string` | `''` | - |
| keyboard | Keyboard type | `'number' \| 'text'` | `'number'` | When `number`, typed and pasted input drops non-digit characters; when `text`, characters are not filtered |
| isCursor | Whether to show cursor | `boolean` | `false` | - |

### Events

| Event | Description | Callback Parameters |
| --- | --- | --- |
| onChange | Triggered when the input value changes | `value: string` |
| onComplete | Triggered when the verification code input is complete | `value: string` |
| onFocus | Triggered when the input field gains focus | - |
| onBlur | Triggered when the input field loses focus | - |
| update:modelValue | `v-model` update event | `value: string` |

### Expose

| Method | Description | Parameters | Return Value |
| --- | --- | --- | --- |
| focus | Focus the input field | - | `void` |
| getValue | Get the normalized current input value | - | `string` |
| isDisabled | Get whether the input is currently disabled (including disabled state inherited from Form) | - | `boolean` |

## Keyboard and focus

The container can be focused with Tab, and it exposes `role` `group`, `aria-disabled`, and `aria-readonly`. When disabled, `tabindex` is `-1` and the container is removed from the tab order. The hidden native input has `tabindex` `-1`. When the container receives focus and is neither disabled nor readonly, focus moves to the hidden input.

On H5, when focus is on the container rather than the inner input, Backspace deletes the last character. When focus is on the inner input, Backspace is left to native handling. Escape or Delete clears the value. These keys are ignored when the field is disabled or readonly. Repeated Escape or Delete is ignored.
