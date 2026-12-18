---
layout: doc
outline: deep
title: NumberKeyboard
titleTemplate: SeeYouUI - NumberKeyboard
description: SeeYouUI seeNumberKeyboard number keyboard component
iframeSrc: /pages/seeNumberKeyboard/index
---

# NumberKeyboard

Bottom-sheet number keyboard supporting `number` / `decimal` / `idcard` / `custom` modes, randomized digit layout, max length, and safe-area adaptation.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Basic Usage

Control visibility with `v-model:show` and sync the input value with `v-model`.

```vue
<template>
  <see-button @click="show = true">Open</see-button>
  <see-number-keyboard v-model:show="show" v-model="value" title="Enter amount" :max-length="12" />
</template>

<script setup>
import { ref } from 'vue'
const show = ref(false)
const value = ref('')
</script>
```

## Decimal / ID Card / Custom

```vue
<template>
  <see-number-keyboard v-model:show="show1" mode="decimal" is-random />
  <see-number-keyboard v-model:show="show2" mode="idcard" :max-length="18" />
  <see-number-keyboard
    v-model:show="show3"
    mode="custom"
    extra-key="."
    extra-key-value="."
  />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| show | `boolean` | `false` | Keyboard visibility (`v-model:show`) |
| modelValue | `string` | `''` | Controlled input value (optional, used with `maxLength`) |
| mode | `'number' \| 'decimal' \| 'idcard' \| 'custom'` | `'number'` | Keyboard mode |
| extraKey | `string` | `''` | Custom bottom-right key label (`mode=custom`) |
| extraKeyValue | `string` | `''` | Custom key value (defaults to `extraKey`) |
| isShowClose | `boolean` | `true` | Show close button |
| isShowDelete | `boolean` | `true` | Show delete key |
| isRandom | `boolean` | `false` | Shuffle digit keys each open |
| title | `string` | `''` | Header title |
| deleteText | `string` | `''` | Delete key label (falls back to i18n) |
| closeText | `string` | `''` | Close key label (falls back to i18n) |
| isCloseOnClickOverlay | `boolean` | `true` | Close when overlay is clicked |
| isSafeArea | `boolean` | `true` | Adapt bottom safe area |
| maxLength | `number` | `0` | Max input length (`<=0` unlimited) |
| ariaLabel | `string` | `''` | Accessible label. Empty uses `title`, or if `title` is also empty, the locale pack: `数字键盘` in Chinese, `Number keyboard` in English |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| update:show | `(show: boolean)` | Visibility update |
| update:modelValue | `(value: string)` | Input value update |
| onInput | `(key: string)` | Digit / extra key pressed |
| onDelete | `-` | Delete key pressed |
| onClose | `-` | Closed via button or overlay |
| onOpen | `-` | Opened |
| onClosed | `-` | Closed animation finished |

## Expose

| Method | Signature | Description |
|--------|-----------|-------------|
| open | `() => void` | Open keyboard |
| close | `() => void` | Close keyboard |
