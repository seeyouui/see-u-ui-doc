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

## Keyboard

Keyboard adjustment works only on H5. The root has `role="group"`, plus `aria-label` and `aria-disabled`. Keyboard adjustment is ignored while the picker is disabled.

- The saturation and value panel has `role="slider"`, `aria-label="饱和度与明度"`, and an `aria-valuetext` with the current saturation and value. `tabindex` is `0` when enabled and `-1` when disabled. `ArrowLeft` / `ArrowRight` decrease / increase saturation by 1, and `ArrowUp` / `ArrowDown` increase / decrease value by 1. Holding Shift uses a step of 10. `Home` sets saturation to 0, and `End` sets saturation to 100. Saturation and value are clamped to 0 through 100.
- The hue bar has `role="slider"`, `aria-label="色相"`, `aria-orientation="horizontal"`, and a range of 0 to 360. `tabindex` is `0` when enabled and `-1` when disabled. `ArrowLeft` / `ArrowDown` decrease hue by 1, and `ArrowRight` / `ArrowUp` increase hue by 1. Holding Shift uses a step of 10. `Home` sets hue to 0, and `End` sets hue to 360.
- The alpha bar has `role="slider"`, `aria-label="透明度"`, `aria-orientation="horizontal"`, and a range of 0 to 100. `tabindex` is `0` when enabled and `-1` when disabled. Arrow keys change alpha by 1 percentage point, or by 10 while Shift is held: `ArrowLeft` / `ArrowDown` decrease it, and `ArrowRight` / `ArrowUp` increase it. `Home` sets alpha to 0, and `End` sets alpha to 100.
- Each preset swatch has `role="button"` and an `aria-label` equal to its color. `tabindex` is `0` when enabled and `-1` when disabled. When a swatch is focused, `Enter`, Space, or `Spacebar` selects that color.
- A keyboard change on the panel, hue bar, or alpha bar emits `update:modelValue`, `onChange`, and `onFinish`. Selecting a preset swatch emits the same three events.

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| model-value / v-model | Color hex. If the initial value cannot be parsed, the panel uses hue 210, saturation 70, value 100 and alpha 1. A later empty value keeps the current panel, and a later unparsable value also keeps the current panel | string | #3c9cff |
| is-show-hue | Hue bar | boolean | true |
| is-show-alpha | Alpha | boolean | false |
| swatches | Presets | string[] | [] |
| width | Width. A number is suffixed with `px`; a string is used as-is | number \| string | 100% |
| panel-height | Panel height. A number is suffixed with `px`; a string is used as-is | number \| string | 160 |
| is-disabled | Disabled | boolean | false |
| aria-label | A11y (zh-CN: 颜色选择器) | string | (zh-CN) |

### Events

| Event | Description | Callback args |
|------|------|------|
| update:modelValue | Two-way binding | `(value: string)` |
| on-change | Fires while dragging | `(value: string)` |
| on-finish | Fires when the pointer is released | `(value: string)` |
