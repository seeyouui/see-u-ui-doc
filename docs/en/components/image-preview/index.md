---
layout: doc
outline: deep
title: ImagePreview
titleTemplate: SeeYouUI - ImagePreview
description: SeeYouUI SeeImagePreview fullscreen image preview
iframeSrc: /pages/seeImagePreview/index
---

# ImagePreview

> Fullscreen image preview with swipe, double-tap / pinch zoom, index, close button. Works on H5 / mini programs / App.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Examples

### Basic

```html:line-numbers {}
<see-image-preview v-model:show="show" :images="images" :start-position="0" @on-change="onChange" />
```

```ts:line-numbers {}
const show = ref(false)
const images = [
  'https://www.seeuui.cn/logo.png',
  'https://cdn.jsdelivr.net/gh/seeyouui/see-u-ui@main/static/logo.png'
]
```

### Keep open on image tap

```html:line-numbers {}
<see-image-preview v-model:show="show" :images="images" :is-close-on-click-image="false" />
```

### Disable zoom

```html:line-numbers {}
<see-image-preview v-model:show="show" :images="images" :is-zoomable="false" />
```

### Custom max zoom

```html:line-numbers {}
<see-image-preview
  v-model:show="show"
  :images="images"
  :max-zoom="4"
  :double-tap-zoom="2.5"
  @on-scale="onScale"
/>
```


::: tip Text prop defaults
SeeYouUI ships Chinese literal defaults for many text props (see source @default). English docs mark those defaults as (zh-CN) and give an EN gloss in the description — pass the prop explicitly to localize.
:::

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| show / v-model:show | Visible | `boolean` | `false` |
| images | Image URLs | `string[]` | `[]` |
| start-position | Start index. When opened, and when this value changes while shown, it is clamped between 0 and the last image; it is 0 when there are no images | `number` | `0` |
| is-show-index | Show index | `boolean` | `true` |
| is-show-close-btn | Show close button | `boolean` | `true` |
| is-close-on-click-image | Close on image tap | `boolean` | `true` |
| is-close-on-click-overlay | Close on overlay tap | `boolean` | `true` |
| is-loop | Loop | `boolean` | `true` |
| overlay-background | Overlay color | `string` | `'rgba(0, 0, 0, 0.9)'` |
| z-index | z-index | `number` | `2000` |
| duration | Animation ms | `number` | `300` |
| is-lock-scroll | Lock background scroll | `boolean` | `true` |
| mode | Image mode | `string` | `'aspectFit'` |
| is-zoomable | Enable double-tap / pinch zoom | `boolean` | `true` |
| max-zoom | Max scale. A value of 1 or less is treated as 3; the scale is clamped between 1 and that maximum | `number` | `3` |
| double-tap-zoom | Double-tap target scale. A value not greater than 1 is treated as 2. The result is then limited between 1 and the maximum zoom | `number` | `2` |
| aria-label | A11y label (EN gloss: Image preview) | `string` | `(zh-CN)` |

### Events

| Event | Description | Args |
|------|-------------|------|
| on-change | Image changed | `(index: number)` |
| on-open | Opened | - |
| on-close | Closed | - |
| on-scale | Scale changed | `(scale: number)` |
| update:show | Visibility sync | `(show: boolean)` |

### Slots

| Name | Description | Scope |
|------|-------------|-------|
| default | Overlay slot | `{ index, image, scale }` |
