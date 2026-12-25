---
layout: doc
outline: deep
title: Subsection Segment Control
titleTemplate: SeeYouUI - Subsection Segment Control
description: SeeYouUI component library seeSubsection segment control component
iframeSrc: /pages/seeSubsection/index
---

# Subsection Segment Control

A lighter switching control than Tabs, without content area. Supports three styles: default (bottom highlight bar), button (filled background), pill (capsule slider).

## Basic Usage

```vue
<template>
  <see-subsection v-model="active" :options="options" />
</template>

<script setup>
import { ref } from 'vue'
const active = ref('one')
const options = [
  { label: 'Option One', value: 'one' },
  { label: 'Option Two', value: 'two' },
  { label: 'Option Three', value: 'three' }
]
</script>
```

## Button Style

```vue
<template>
  <see-subsection v-model="active" :options="options" type="button" />
</template>
```

## Pill Style

```vue
<template>
  <see-subsection v-model="active" :options="options" type="pill" />
</template>
```

## SubsectionOption

| Property | Type | Description |
|----------|------|-------------|
| label | string | Display text |
| value | string \| number | Option value |
| isDisabled | boolean | Whether disabled |

## Keyboard and accessibility

- The root has `tablist` semantics, and each visible option is a `tab` with `aria-selected` and `aria-disabled`.
- A roving tabindex puts the selected enabled option in the tab order. If the selected option is disabled, the first enabled option is used instead. Disabled options, and all options while the component is disabled, are removed from the tab order.
- H5 only: Enter or Space selects the current option and prevents the default Space scroll. Repeated keydown events from a held key do not activate it again.
- H5 only: Arrow keys move between enabled options and select the target, skipping disabled options and wrapping around. `Home` selects the first enabled option, and `End` selects the last enabled option. Focus moves to the target option.
- Selecting the already selected value by click or keyboard does not emit again.
- Clicks and keyboard events after unmount have no effect.

## Props

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| modelValue | string \| number | `''` | Currently selected value |
| options | SubsectionOption[] | `[]` | Option list. A non-array value such as null is treated as an empty list. A null or non-object entry is hidden and keeps its original index. The pill slider is divided by the visible options, and hidden entries are not counted |
| type | `'default' \| 'button' \| 'pill'` | `'default'` | Style type |
| size | `'small' \| 'default' \| 'large'` | `'default'` | Size |
| activeColor | string | `''` | Background color when active |
| isDisabled | boolean | `false` | Whether all disabled |
| isFullWidth | boolean | `false` | Whether to fill full width |

## Events

| Event | Parameters | Description |
|-------|-----------|-------------|
| onChange | value, option | Option switch |
| update:modelValue | value | v-model update |
