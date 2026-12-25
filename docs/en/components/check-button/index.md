---
layout: doc
outline: deep
title: CheckButton
titleTemplate: SeeYouUI - CheckButton
description: SeeYouUI seeCheckButton option chip group component
iframeSrc: /pages/seeCheckButton/index
---

# CheckButton

Single/multiple option chip group for filters, quick picks, and form tags.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Basic Usage (Single)

```vue
<template>
  <see-check-button v-model="value" :options="options" is-round />
</template>
```

## Multiple with Max

```vue
<template>
  <see-check-button v-model="values" :options="options" is-multiple :max="3" />
</template>
```

## Block Layout

```vue
<template>
  <see-check-button v-model="value" :options="options" is-block />
</template>
```

## Keyboard and selection rules

- Each enabled button can receive focus and has `aria-pressed`. Disabled buttons, and all buttons while the group is disabled, are removed from the tab order.
- H5 only: Enter or Space toggles the current button and prevents the default Space scroll. Repeated keydown events from a held key do not activate it again.
- In multiple mode, a scalar selected value counts toward `max`. After `max` is reached, choosing another button does not add it.
- Clicks, keyboard events, and `clear` after unmount have no effect.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| modelValue | `string \| number \| Array<string \| number>` | `-` | Selected value(s). In multiple mode, a non-array scalar is treated as one selected value, and `null`, `undefined`, or an empty string is treated as no selection. In single mode, an array shows only its first value as selected |
| options | `CheckButtonOption[]` | `[]` | Option list. A non-array value such as null is treated as an empty list. A null or non-object entry is hidden |
| isMultiple | `boolean` | `false` | Enable multiple selection |
| max | `number` | `0` | Max selected count (`<=0` unlimited) |
| size | `'small' \| 'default' \| 'large'` | `'default'` | Size |
| isBlock | `boolean` | `false` | Full-width equal split |
| isRound | `boolean` | `false` | Pill shape |
| isDisabled | `boolean` | `false` | Disable whole group |
| ariaLabel | `string` | `''` | Accessible label. Empty uses the locale pack: `选项按钮组` in Chinese, `Check button group` in English |

## CheckButtonOption

| Field | Type | Description |
|-------|------|-------------|
| value | `string \| number` | Option value |
| label | `string` | Display text |
| isDisabled | `boolean` | Whether this option is disabled. When true, a click or keyboard activation does not toggle the selection, and the option is removed from the tab order |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| update:modelValue | `(value)` | v-model update |
| onChange | `(value, option)` | Selection changed |

## Slots

| Slot | Scope | Description |
|------|-------|-------------|
| option | `{ option, active }` | Custom option renderer |

## Expose

| Method | Signature | Description |
|--------|-----------|-------------|
| clear | `() => void` | Clear selection |
