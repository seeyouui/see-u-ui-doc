---
layout: doc
outline: deep
title: CircleProgress
titleTemplate: SeeYouUI - CircleProgress
description: SeeYouUI CircleProgress component
iframeSrc: /pages/seeCircleProgress/index
---

# CircleProgress

> Ring progress for task completion and dashboards. Supports status colors, custom diameter/stroke, and a center text slot. CSS half-ring implementation works on H5 / Mini Programs / App.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Programs  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Code Examples

### Basic Usage

```html:line-numbers {}
<see-circle-progress :percentage="65" />
```

### Status

```html:line-numbers {}
<see-circle-progress :percentage="100" status="success" />
<see-circle-progress :percentage="68" status="warning" />
<see-circle-progress :percentage="42" status="error" />
```

### Custom Size & Color

```html:line-numbers {}
<see-circle-progress :percentage="80" size="200rpx" stroke-width="16rpx" active-color="#9c27b0" />
```

### Custom Center

```html:line-numbers {}
<see-circle-progress :percentage="72">
  <template #text="scope">
    <text>{{ scope.percentage }}</text>
  </template>
</see-circle-progress>
```

## API

### Props

| Prop | Description | Type | Default | Accepted Values |
|------|-------------|------|---------|-----------------|
| percentage | Current progress relative to max | `number` | `0` | - |
| max | Maximum value | `number` | `100` | - |
| size | Diameter | `string` | `'160rpx'` | CSS length |
| stroke-width | Stroke width | `string` | `'12rpx'` | CSS length |
| track-color | Track color | `string` | `var(--see-fill-color-light)` | CSS color |
| active-color | Progress color (overrides status) | `string` | - | CSS color |
| status | Status color | `'normal' \| 'success' \| 'warning' \| 'error'` | `'normal'` | normal / success / warning / error |
| show-text | Show center text | `boolean` | `true` | - |
| format | Text formatter | `(percentage: number) => string` | - | - |
| clockwise | Clockwise direction | `boolean` | `true` | - |
| inactive | Use disabled color | `boolean` | `false` | - |
| duration | Animation duration (ms) | `number` | `300` | - |

### Events

| Event | Description | Arguments |
|------|-------------|-----------|
| on-change | Progress changed | `(percentage: number)` |
| on-complete | Reached 100% | - |

### Slots

| Name | Description | Scope |
|------|-------------|-------|
| text | Center text | `{ percentage }` |
| default | Extra content outside the ring | - |
