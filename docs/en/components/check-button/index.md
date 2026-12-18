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

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| modelValue | `string \| number \| Array<string \| number>` | `-` | Selected value(s) |
| options | `CheckButtonOption[]` | `[]` | Option list |
| isMultiple | `boolean` | `false` | Enable multiple selection |
| max | `number` | `0` | Max selected count (`<=0` unlimited) |
| size | `'small' \| 'default' \| 'large'` | `'default'` | Size |
| isBlock | `boolean` | `false` | Full-width equal split |
| isRound | `boolean` | `false` | Pill shape |
| isDisabled | `boolean` | `false` | Disable whole group |
| ariaLabel | `string` | `''` | Accessible label. Empty uses the locale pack: `选项按钮组` in Chinese, `Check button group` in English |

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
