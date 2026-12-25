---
layout: doc
outline: deep
title: CircleProgress
titleTemplate: SeeYouUI - CircleProgress
description: SeeYouUI SeeCircleProgress ring progress component
iframeSrc: /pages/seeCircleProgress/index
---

# CircleProgress

> Ring progress with status colors, custom size/stroke, start position, fill color, and center text slot. CSS half-ring implementation for H5 / mini programs / App.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Examples

### Basic

```html:line-numbers {}
<see-circle-progress :percentage="65" />
```

### Status

```html:line-numbers {}
<see-circle-progress :percentage="100" status="success" />
<see-circle-progress :percentage="68" status="warning" />
<see-circle-progress :percentage="42" status="error" />
```

### Custom size & color

```html:line-numbers {}
<see-circle-progress :percentage="80" size="200rpx" stroke-width="16rpx" active-color="#9c27b0" />
```

### Start position

```html:line-numbers {}
<see-circle-progress :percentage="60" start-position="top" />
<see-circle-progress :percentage="60" start-position="right" />
<see-circle-progress :percentage="60" start-position="bottom" />
<see-circle-progress :percentage="60" start-position="left" />
```

### Fill & text style

```html:line-numbers {}
<see-circle-progress
  :percentage="75"
  fill-color="#ecf5ff"
  text-color="#2979ff"
  text-size="32rpx"
/>
```

### Counterclockwise / inactive

```html:line-numbers {}
<see-circle-progress :percentage="70" :clockwise="false" />
<see-circle-progress :percentage="70" inactive />
```

### Custom center

```html:line-numbers {}
<see-circle-progress :percentage="72">
  <template #text="scope">
    <text>{{ scope.percentage }}</text>
  </template>
</see-circle-progress>
```

The displayed percentage is `percentage / max * 100`, clamped to 0 through 100, then rounded to two decimal places. If `max` is less than or equal to 0, it is treated as 100. `onChange` and the center text slot receive this clamped percentage.

## API

### Props

| Prop | Description | Type | Default | Options |
|------|-------------|------|---------|---------|
| percentage | Current progress (relative to max) | `number` | `0` | - |
| max | Maximum value | `number` | `100` | - |
| size | Diameter | `string` | `'160rpx'` | CSS length |
| stroke-width | Stroke width | `string` | `'12rpx'` | CSS length |
| track-color | Track color | `string` | `var(--see-fill-color-light)` | CSS color |
| active-color | Progress color (overrides status) | `string` | - | CSS color |
| fill-color | Inner fill color | `string` | `var(--see-bg-color)` | CSS color |
| text-color | Center text color | `string` | `var(--see-text-color)` | CSS color |
| text-size | Center text font size | `string` | `'28rpx'` | CSS length |
| start-position | Progress start position | `'top' \| 'right' \| 'bottom' \| 'left'` | `'top'` | top / right / bottom / left |
| status | Status color | `'normal' \| 'success' \| 'warning' \| 'error'` | `'normal'` | normal / success / warning / error |
| show-text | Show center text | `boolean` | `true` | - |
| format | Text formatter | `(percentage: number) => string` | - | - |
| clockwise | Clockwise | `boolean` | `true` | - |
| inactive | Use disabled color | `boolean` | `false` | - |
| duration | Animation duration (ms) | `number` | `300` | - |

### Events

| Event | Description | Args |
|------|-------------|------|
| on-change | Progress changed | `(percentage: number)` |
| on-complete | Reached 100% | - |

### Slots

| Name | Description | Scope |
|------|-------------|-------|
| text | Center text | `{ percentage }` |
| default | Extra content outside the ring | - |
