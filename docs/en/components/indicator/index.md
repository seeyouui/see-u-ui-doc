---
layout: doc
outline: deep
title: Indicator
titleTemplate: SeeYouUI - Indicator
description: SeeYouUI SeeIndicator page/carousel indicator
iframeSrc: /pages/seeIndicator/index
---

# Indicator

Standalone page/carousel indicator with dots, line, or number styles. Supports horizontal/vertical layout and optional click-to-change.

## Platform compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Basic usage

```vue
<template>
  <see-indicator :count="5" v-model="current" />
</template>
```

## Clickable line / number

```vue
<template>
  <see-indicator :count="4" v-model="current" type="line" is-clickable />
  <see-indicator :count="6" v-model="current" type="number" is-clickable />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| count | number | 0 | Total items. Floored and clamped to 0 or more; a value that cannot be converted to a number, or is 0, is treated as 0 |
| modelValue | number | 0 | Active index (0-based) |
| type | dots / line / number | dots | Style |
| direction | horizontal / vertical | horizontal | Direction |
| isClickable | boolean | false | Click to change |
| activeColor | string | var(--see-primary) | Active color |
| inactiveColor | string | var(--see-border-color) | Inactive color |
| size | string | 16rpx | Size |
| gap | string | 12rpx | Gap |
| ariaLabel | string | '' | Aria label. Empty falls back to the fixed Chinese string `指示器` |

## Events

| Event | Description | Callback args |
|-------|-------------|------|
| update:modelValue | v-model update | `(index: number)` |
| onChange | Changed (clickable only) | `(index: number)` |
| onClick | Item clicked | `(index: number)` |
