---
layout: doc
outline: deep
title: SlideVerify
titleTemplate: SeeYouUI - SlideVerify
description: SeeYouUI seeSlideVerify human verification slider component
iframeSrc: /pages/seeSlideVerify/index
---

# SlideVerify

Human verification slider supporting touch and mouse drag, customizable threshold and colors, verification duration callback, keyboard accessibility, and programmatic reset.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Basic Usage

Bind verified state with `v-model`. Dragging past the threshold locks the slider and emits `onSuccess(durationMs)`. Call `reset()` via ref to reset.

```vue
<template>
  <see-slide-verify ref="verifyRef" v-model="verified" @onSuccess="onPass" />
</template>

<script setup>
import { ref } from 'vue'
const verifyRef = ref(null)
const verified = ref(false)
const onPass = (duration) => console.log('verified in', duration, 'ms')
</script>
```

## Custom Text & Colors

```vue
<template>
  <see-slide-verify
    v-model="verified"
    text="Slide to unlock"
    success-text="Unlocked"
    active-bg="#7232dd"
    success-bg="#07c160"
    :radius="22"
  />
</template>
```

## Disabled State

```vue
<template>
  <see-slide-verify :model-value="false" is-disabled />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| modelValue | `boolean` | `false` | Verified state (v-model) |
| text | `string` | `''` | Default prompt text (falls back to i18n) |
| successText | `string` | `''` | Verified prompt text (falls back to i18n) |
| height | `number` | `44` | Track height in px |
| sliderWidth | `number` | `48` | Slider thumb width in px |
| trackWidth | `number` | `300` | Fallback track width in px when DOM measurement is unavailable |
| radius | `number` | `8` | Border radius in px |
| threshold | `number` | `0.95` | Pass ratio threshold. Clamped between 0.5 and 1. A value of 0, an empty value, or a value that cannot be converted to a number is treated as 0.95 |
| trackBg | `string` | `''` | Track background color |
| activeBg | `string` | `''` | Active progress background color |
| successBg | `string` | `''` | Success progress background color |
| sliderBg | `string` | `''` | Slider thumb background color |
| isDisabled | `boolean` | `false` | Disable interaction |
| ariaLabel | `string` | `''` | Accessible label |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| update:modelValue | `(verified: boolean)` | v-model update |
| onSuccess | `(duration: number)` | Emitted on verification pass with duration in ms |
| onFail | `-` | Emitted when released before reaching threshold |
| onReset | `-` | Emitted when reset |
| onStart | `-` | Emitted when dragging starts |

## Slots

| Slot | Scope | Description |
|------|-------|-------------|
| text | `{ verified: boolean, progress: number }` | Custom track label |
| slider | `{ verified: boolean }` | Custom slider thumb content |

## Expose

| Method | Signature | Description |
|--------|-----------|-------------|
| reset | `() => void` | Reset to unverified state |

---

### Cross-Platform Notes

- Touch dragging works on every platform.
- Mouse dragging works only on H5: the `mousedown` handler is wrapped in `#ifdef H5`, so App and mini programs do not follow the mouse.
- Keyboard activation works only on H5: after the slider is focused, Enter or Space completes verification and emits `onSuccess` with duration `0`. App and mini programs do not handle those keys.
