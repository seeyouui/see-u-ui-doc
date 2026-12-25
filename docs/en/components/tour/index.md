---
layout: doc
outline: deep
title: Tour
titleTemplate: SeeYouUI - Tour
description: SeeYouUI SeeTour guided tour
iframeSrc: /pages/seeTour/index
---

# Tour

> Step-by-step highlight guidance with mask cutout, tip panel, scroll-into-view, missing-element strategy, and a custom highlight slot.

## Platform

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## Examples

```html:line-numbers {}
<see-tour v-model="show" :steps="[{ element: '#step1', content: 'First tip' }]" />
```

```html:line-numbers {}
<see-tour
  v-model="show"
  v-model:current="current"
  :steps="steps"
  :is-scroll-into-view="true"
  missing-strategy="center"
  :is-click-mask-next="true"
/>
```

```html:line-numbers {}
<see-tour v-model="show" :steps="steps" missing-strategy="skip" />
```

```html:line-numbers {}
<see-tour v-model="show" :steps="steps">
  <template #highlight="{ rect }">
    <view v-if="rect" class="my-highlight" />
  </template>
</see-tour>
```


::: tip Text prop defaults
SeeYouUI ships Chinese literal defaults for many text props (see source @default). English docs mark those defaults as (zh-CN) and give an EN gloss in the description — pass the prop explicitly to localize.
:::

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
| prev-text / next-text / skip-text / finish-text | Button labels (EN gloss: Previous / Next / Skip / Done) | string | `(zh-CN)` |
| is-click-mask-next | Tap mask to advance | boolean | false |
| is-show-buttons | Show buttons | boolean | true |
| z-index | z-index | number | 1100 |
| custom-class | Custom class | string | '' |
| aria-label | Root aria-label. Empty falls back to the fixed Chinese string `引导` | string | '' |
| aria-actions-label | Actions group aria-label. Empty falls back to the fixed Chinese string `引导操作` | string | '' |
| is-scroll-into-view | Auto-scroll off-screen targets | boolean | true |
| scroll-duration | Scroll animation duration (ms) | number | 280 |
| missing-strategy | When target missing: center / skip / finish / wait | string | center |

### TourStep

| Prop | Description | Type |
|------|------|------|
| element | Target selector | string |
| content | Tip text | string |
| padding / offset / placement | Per-step overrides | number / string |
| missing-strategy | Per-step missing strategy | string |
| is-scroll-into-view | Per-step scroll override | boolean |

### Events

| Event | Description | Callback args |
|------|------|------|
| update:modelValue | Visibility change | `(show: boolean)` |
| update:current | Current step change | `(current: number)` |
| on-change | Step change | `(payload: { current: number })` |
| on-prev / on-next | Previous / next | `(payload: { current: number; total: number })` |
| on-finish / on-skip | Finish / skip | `(payload: { current: number; total: number })` |
| on-missing | Target not found `{ current, element, strategy }` | `(payload: { current: number; element?: string; strategy: TourMissingStrategy })` |

### Methods

| Method | Description |
|------|------|
| next / prev / finish / skip | Control the tour |
| refresh | Remeasure current target |

### Slots

| Name | Description |
|------|------|
| content | Custom tip (`step` / `current` / `total`) |
| highlight | Custom highlight (`rect` / `step` / `padding`) |

---

### Cross-Platform Notes

- When `isScrollIntoView` is `true` and the target is outside the viewport, H5 first calls the target element's `scrollIntoView` (smooth, centered) and waits at most the smaller of `scrollDuration` and 320ms.
- On other platforms, and on H5 when `scrollIntoView` is unavailable, `uni.pageScrollTo` scrolls the target to the center of the viewport with a duration of `scrollDuration`.
