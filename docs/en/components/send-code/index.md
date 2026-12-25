---
layout: doc
outline: deep
title: SendCode
titleTemplate: SeeYouUI - SendCode
description: SeeYouUI seeSendCode countdown send button component
iframeSrc: /pages/seeSendCode/index
---

# SendCode

Countdown send-verification-code button with optional `beforeSend` async gate, manual `start/reset`, and text/button variants. Pairs well with `SeeCode` / `SeeNumberKeyboard`.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Basic Usage

Click emits `onSend` and starts the countdown. Use `beforeSend` to validate the phone number first.

```vue
<template>
  <see-send-code :seconds="60" :before-send="validateMobile" @onSend="sendSms" />
</template>

<script setup>
const validateMobile = () => /^1\d{10}$/.test(mobile.value)
const sendSms = () => { /* request API */ }
</script>
```

## Manual Start

Set `is-auto-start=false` and call `start()` after the API succeeds.

```vue
<template>
  <see-send-code ref="btn" :is-auto-start="false" @onSend="onSend" />
</template>

<script setup>
import { ref } from 'vue'
const btn = ref(null)
const onSend = async () => {
  await apiSendSms()
  btn.value?.start()
}
</script>
```

## Button Variant

```vue
<template>
  <see-send-code variant="button" size="large" />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| seconds | `number` | `60` | Countdown seconds. Floored when the countdown starts. A value of 0, an empty value, or a value that cannot be converted to a number is treated as 60; a value below 1 is treated as 1. Seconds passed to the exposed `start(seconds)` use the same rules |
| text | `string` | `''` | Idle label (falls back to i18n) |
| countingText | `string` | `''` | Counting label template; use `{s}` for remaining seconds. Empty uses the locale pack: `{s}s 后重新获取` in Chinese, `Retry in {s}s` in English |
| variant | `'text' \| 'button'` | `'text'` | Appearance |
| size | `'small' \| 'default' \| 'large'` | `'default'` | Size |
| isDisabled | `boolean` | `false` | External disabled state |
| isAutoStart | `boolean` | `true` | Auto-start countdown after click |
| beforeSend | `() => boolean \| Promise<boolean>` | `-` | Pre-send gate; `false`/reject aborts |
| ariaLabel | `string` | `''` | Accessible label |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| onSend | `-` | Emitted after beforeSend passes |
| onStart | `(seconds: number)` | Countdown started |
| onFinish | `-` | Countdown finished |
| onChange | `(seconds: number)` | Fired each second |

## Slots

| Slot | Scope | Description |
|------|-------|-------------|
| default | `{ counting: boolean, remain: number, text: string }` | Custom button content |

## Expose

| Method | Signature | Description |
|--------|-----------|-------------|
| start | `(seconds?: number) => void` | Start countdown |
| reset | `() => void` | Reset to idle |

---

### Cross-Platform Notes

- Tapping or clicking the button sends on every platform.
- Keyboard activation works only on H5: when the button can be focused, Enter or Space acts like a click. App and mini programs do not handle those keys.
