---
layout: doc
outline: deep
title: Tour
titleTemplate: SeeYouUI - Tour
description: SeeYouUI SeeTour guided tour
iframeSrc: /pages/seeTour/index
---

# Tour

> Step-by-step highlight guidance with mask cutout and tip panel.

## Platform

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## Examples

```html:line-numbers {}
<see-tour v-model="show" :steps="[{ element: '#step1', content: 'First tip' }]" />
```

## API

### Props

| Prop | Description | Type | Default |
|------|------|------|--------|
| model-value | Visible (v-model) | boolean | false |
| steps | Step list | TourStep[] | [] |
| current | Current step (v-model:current) | number | 0 |
| is-mask | Show mask | boolean | true |
| mask-color | Mask color | string | rgba(0,0,0,0.55) |
| offset | Gap between panel and highlight | number | 12 |
| padding | Highlight padding | number | 8 |
| border-radius | Highlight radius | number | 8 |
| prev-text / next-text / skip-text / finish-text | Button labels | string | 上一步 / 下一步 / 跳过 / 完成 |
| is-click-mask-next | Tap mask to advance | boolean | false |
| is-show-buttons | Show buttons | boolean | true |
| z-index | z-index | number | 1100 |
| custom-class | Custom class | string | '' |

### Events

| Event | Description |
|------|------|
| on-change / on-prev / on-next / on-finish / on-skip | Navigation events |

### Methods

| Method | Description |
|------|------|
| next / prev / finish / skip | Control the tour |
