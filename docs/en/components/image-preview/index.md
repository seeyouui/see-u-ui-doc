---
layout: doc
outline: deep
title: ImagePreview
titleTemplate: SeeYouUI - ImagePreview
description: SeeYouUI SeeImagePreview component
iframeSrc: /pages/seeImagePreview/index
---

# ImagePreview

> Fullscreen image preview with swipe, index indicator, close button, and tap-to-close. Works on H5 / Mini Program / App.

## Platform Support

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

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

## API

### Props

| Prop | Description | Type | Default |
|------|------|------|--------|
| show / v-model:show | Whether visible | `boolean` | `false` |
| images | Image URL list | `string[]` | `[]` |
| start-position | Start index (0-based) | `number` | `0` |
| is-show-index | Show index indicator | `boolean` | `true` |
| is-show-close-btn | Show close button | `boolean` | `true` |
| is-close-on-click-image | Close on image tap | `boolean` | `true` |
| is-close-on-click-overlay | Close on overlay tap | `boolean` | `true` |
| is-loop | Loop swipe | `boolean` | `true` |
| overlay-background | Overlay background | `string` | `'rgba(0, 0, 0, 0.9)'` |
| z-index | z-index | `number` | `2000` |
| duration | Animation duration ms | `number` | `300` |
| is-lock-scroll | Lock background scroll | `boolean` | `true` |
| mode | Image mode | `string` | `'aspectFit'` |
| aria-label | Accessibility label | `string` | `'图片预览'` |

### Events

| Event | Description | Params |
|------|------|--------|
| on-change | Image changed | `(index: number)` |
| on-open / on-close | Opened / closed | - |

### Slots

| Name | Description | Scope |
|------|------|--------|
| default | Custom overlay content | `{ index, image }` |
