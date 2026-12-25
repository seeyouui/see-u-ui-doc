---
layout: doc
outline: deep
title: TimeSelect
titleTemplate: SeeYouUI - TimeSelect
description: SeeYouUI SeeTimeSelect discrete time slot picker
iframeSrc: /pages/seeTimeSelect/index
---

# TimeSelect

Generate discrete `HH:mm` slots by step and pick one from a bottom sheet. Built for booking and shifts — different from the wheel-based `DatetimePicker`.

## Platform compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Basic usage

```vue
<template>
  <see-time-select v-model="time" start="09:00" end="18:00" :step="30" />
</template>

<script setup>
import { ref } from 'vue'
const time = ref('09:30')
</script>
```

## Step and selectable range

```vue
<template>
  <see-time-select
    v-model="time"
    start="08:00"
    end="22:00"
    :step="15"
    min-time="10:00"
    max-time="20:00"
    is-clearable
  />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| modelValue | string | '' | Current time (HH:mm), v-model |
| start | string | '09:00' | Start time |
| end | string | '18:00' | End time |
| step | number | 30 | Step in minutes. When generating slots it is floored, and values below 1 are treated as 1; 0 or a non-numeric value is treated as 30 |
| minTime | string | '' | Disable slots earlier than this |
| maxTime | string | '' | Disable slots later than this |
| placeholder | string | '' | Placeholder |
| title | string | '' | Panel title |
| isDisabled | boolean | false | Disabled |
| isClearable | boolean | false | Clearable |
| maxHeight | string | '50vh' | List max height |
| ariaLabel | string | '' | Aria label |

## Events

| Event | Description | Callback args |
|-------|-------------|------|
| update:modelValue | v-model update | `(value: string)` |
| onChange | Selection changed | `(value: string)` |
| onClear | Cleared | - |
| onOpen / onClose | Panel open/close | - |

## Methods

| Method | Description |
|--------|-------------|
| open | Open panel |
| close | Close panel |
