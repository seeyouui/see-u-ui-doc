---
layout: doc
outline: deep
title: Steps
titleTemplate: SeeYouUI - Steps
description: SeeYouUI component library seeSteps component
iframeSrc: /pages/seeSteps/index
---

# Steps

Multi-step process guidance component. Supports horizontal/vertical directions, four states (wait/process/finish/error), dot style, and clickable switching.

## Basic Usage

```vue
<template>
  <see-steps v-model="current" :steps="steps" />
</template>

<script setup>
import { ref } from 'vue'
const current = ref(1)
const steps = [
  { title: 'Step One', description: 'Description One' },
  { title: 'Step Two', description: 'Description Two' },
  { title: 'Step Three', description: 'Description Three' }
]
</script>
```

## Vertical Direction

```vue
<template>
  <see-steps v-model="current" :steps="steps" direction="vertical" />
</template>
```

## Dot Style

```vue
<template>
  <see-steps v-model="current" :steps="steps" :is-dot-style="true" />
</template>
```

## StepItem

| Property | Type | Description |
|----------|------|-------------|
| title | string | Step title |
| description | string | Step description |
| icon | string | Step icon |
| status | `'wait' \| 'process' \| 'finish' \| 'error'` | Step status |

## Free Jumping

By default (when `isClickable=true`), users can only step back to previously completed steps. To allow jumping freely between any steps, enable `isFreeJump`:

```vue
<template>
  <see-steps
    v-model="current"
    :steps="steps"
    :is-clickable="true"
    :is-free-jump="true"
  />
</template>
```

## Keyboard and step rules

- When `isClickable` is true, reachable steps can receive focus. When `isFreeJump` is off, steps after the current step are removed from the tab order and marked `aria-disabled`. When `isClickable` is false, no tabindex is set.
- H5 only: Enter or Space activates a reachable step with the same rules as a click, and prevents the default Space scroll. Repeated keydown events from a held key do not activate it again.
- Clicks and keyboard events after unmount have no effect.

## Props

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| modelValue | number | `0` | Current step index. Out-of-range values are clamped to `[0, steps.length - 1]`. A non-finite value such as NaN, or a negative value, is treated as step 0. A fractional value is floored, so exactly one step is shown in process |
| steps | StepItem[] | `[]` | Step list. A non-array value such as null is treated as an empty list. A null or non-object entry is replaced with a placeholder whose title is empty, and later indexes stay the same |
| direction | `'horizontal' \| 'vertical'` | `'horizontal'` | Direction |
| activeColor | string | `''` | Color when active |
| inactiveColor | string | `''` | Color when inactive. The current implementation does not read this prop, so inactive steps keep the default color |
| isDotStyle | boolean | `false` | Whether to use dot style |
| isClickable | boolean | `false` | Whether clickable |
| isFreeJump | boolean | `false` | Whether to allow free jumping. When `false`, only allows stepping back to completed steps; when `true`, any step can be activated |

## Events

| Event | Parameters | Description |
|-------|-----------|-------------|
| update:modelValue | value | v-model sync (emitted on click) |
| onChange | index, step | Step switch |
| onFinish | - | Complete all steps (emitted when switching to the last step) |
