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

## Keyboard and focus

- The trigger has `role="combobox"`, `aria-expanded`, and `aria-haspopup="listbox"`. When disabled or readonly, the trigger `tabindex` is `-1`; otherwise it is `0`.
- Options use a roving tabindex: only the selected enabled option is in the tab order. If there is no such option, the first enabled option is in the tab order. Disabled options are removed from the tab order.
- H5 only: pressing Enter or Space on the trigger opens or closes the panel and prevents Space from scrolling the page. Repeated keydown events from holding a key do not fire again. Pressing ArrowDown or ArrowUp on the trigger opens the panel and moves focus to the currently focusable option.
- H5 only: pressing Enter or Space on the clear button or the cancel button clears the value or closes the panel.
- H5 only: pressing Enter or Space on an enabled option selects it. Arrow keys, Home, and End move focus between enabled options, skipping disabled options and wrapping around, without changing the selection. Pressing Escape inside the panel closes it.
- When disabled or readonly, keyboard actions on the trigger do not open or close the panel.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| modelValue | string | '' | Current time (HH:mm), v-model |
| start | string | '09:00' | Start time in `H:mm` or `HH:mm`. Leading and trailing whitespace is trimmed. If it cannot be parsed, the hour is outside 0-23 or the minute is outside 0-59, it falls back to `09:00`; if it is later than `end`, it is swapped with `end` |
| end | string | '18:00' | End time, in the same format as `start`. If it cannot be parsed, it falls back to `18:00`; if it is earlier than `start`, it is swapped with `start`. Options start at `start` and increase by `step` while they do not exceed `end` |
| step | number | 30 | Step in minutes. When generating slots it is floored; NaN, infinite, smaller than 1 or non-numeric values fall back to 30 |
| minTime | string | '' | Lower bound; options earlier than this are disabled. Empty or unparsable values have no effect |
| maxTime | string | '' | Upper bound; options later than this are disabled. Empty or unparsable values have no effect |
| placeholder | string | '' | Placeholder |
| title | string | '' | Panel title |
| isDisabled | boolean | false | Disabled. When disabled, the panel does not open and the clear button is hidden. The parent Form isDisabled also applies |
| isReadonly | boolean | false | Readonly; when readonly the panel does not open and the clear button is hidden. The parent Form isReadonly also applies |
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
