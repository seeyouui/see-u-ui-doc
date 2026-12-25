---
layout: doc
outline: deep
title: ColorPicker
titleTemplate: SeeYouUI - ColorPicker
description: SeeYouUI SeeColorPicker
iframeSrc: /pages/seeColorPicker/index
---

# ColorPicker

HSV panel + hue bar; optional alpha and swatches; hex output.

## Platform

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     OK     |  OK  |   OK   |

## Examples

### Basic

```html:line-numbers {}
<see-color-picker v-model="color" />
```

### Alpha

```html:line-numbers {}
<see-color-picker v-model="color" is-show-alpha />
```

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| model-value / v-model | Hex color | string | #3c9cff |
| is-show-hue | Hue bar | boolean | true |
| is-show-alpha | Alpha | boolean | false |
| swatches | Presets | string[] | [] |
| width | Width | number \| string | 100% |
| panel-height | Panel height | number \| string | 160 |
| is-disabled | Disabled | boolean | false |
| aria-label | A11y (zh-CN: 颜色选择器) | string | (zh-CN) |

### Events

| Event | Description | Callback args |
|------|------|------|
| update:modelValue | Two-way binding | `(value: string)` |
| on-change | Fires while dragging | `(value: string)` |
| on-finish | Fires when the pointer is released | `(value: string)` |
