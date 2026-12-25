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
| v-model / model-value | Bound value | `string` | `''` |
| length | Length | `number` | `6` |
| is-focus | Autofocus | `boolean` | `false` |
| is-disabled | Disabled | `boolean` | `false` |
| is-readonly | Readonly | `boolean` | `false` |
| size | Size | `CodeSize` | `default` |
| type | Display type | `CodeType` | `box` |
| is-mask | Mask dots | `boolean` | `true` |
| gap | Cell gap (rpx) | `number` | `16` |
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
| getValue | Get current value |
