---
layout: doc
outline: deep
title: PasswordInput
titleTemplate: SeeYouUI - PasswordInput
description: SeeYouUI SeePasswordInput
iframeSrc: /pages/seePasswordInput/index
---

# PasswordInput

> Thin wrapper over SeeCode with mask and number keyboard defaults.

## Platform compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Examples

### Basic

```html:line-numbers {}
<see-password-input v-model="value" @on-complete="onComplete" />
```

### Plain text

```html:line-numbers {}
<see-password-input v-model="value" :is-mask="false" />
```

## API

### Props

| Prop | Description | Type | Default |
|------|------|------|--------|
| v-model / model-value | Bound value. A number is shown as a string, and `NaN` is shown as empty. `null` or `undefined` is treated as empty. An array is joined, ignoring `null` items. Other types are treated as empty. A value longer than the password length is truncated | `string` | `''` |
| length | Length. `NaN`, infinity, `0`, a negative value, or `null` falls back to `6`. A fractional value is floored | `number` | `6` |
| is-focus | Autofocus | `boolean` | `false` |
| is-disabled | Disabled. A disabled parent Form also disables the container | `boolean` | `false` |
| is-readonly | Readonly. A readonly parent Form also makes the container readonly | `boolean` | `false` |
| size | Size | `CodeSize` | `default` |
| type | Display type | `CodeType` | `box` |
| is-mask | Mask dots | `boolean` | `true` |
| gap | Cell gap (rpx). `NaN`, infinity, or a negative value falls back to `16` | `number` | `16` |
| is-cursor | Show cursor | `boolean` | `true` |
| aria-label | Accessibility label. Empty falls back to the fixed Chinese string `密码输入` | `string` | `''` |

### Events

| Event | Description | Callback args |
|------|------|------|
| update:modelValue | `v-model` update. Emitted when the inner input value changes | `(value: string)` |
| on-change | Value changed | `(value: string)` |
| on-complete | Input complete | `(value: string)` |
| on-focus / on-blur | Focus / blur | - |

### Methods

| Method | Description |
|------|------|
| focus | Focus input |
| getValue | Get the normalized current value |

## Keyboard and focus

The container can be focused with Tab, and it exposes `aria-disabled` and `aria-readonly`. When disabled, `tabindex` is `-1` and the container is removed from the tab order. When the container receives focus and is neither disabled nor readonly, focus moves to the inner input. Disabled and readonly include both the component props and a parent Form.

On H5, when focus is on the container rather than the inner input, Backspace deletes the last character, and Escape or Delete clears the value. These keys are ignored when the field is disabled or readonly. Repeated Escape or Delete is ignored. A repeated Backspace is ignored only when the value is already empty.
