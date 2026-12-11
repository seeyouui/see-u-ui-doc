---
layout: doc
outline: deep
title: ImgCropper
titleTemplate: SeeYouUI - ImgCropper
description: SeeYouUI SeeImgCropper image cropper
iframeSrc: /pages/seeImgCropper/index
---

# ImgCropper

Image crop dialog: pan / pinch inside a fixed frame, optional rotate, and export — for avatars and covers before upload.

## Platform

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     -      |  OK  |   OK   |

## Examples

### Basic

```html:line-numbers {}
<see-img-cropper v-model:show="show" :src="src" @on-confirm="onConfirm" />
```

### Aspect 16:9

```html:line-numbers {}
<see-img-cropper v-model:show="show" :src="src" :aspect-ratio="16/9" />
```

### Export JPG

```html:line-numbers {}
<see-img-cropper
  v-model:show="show"
  :src="src"
  export-type="jpg"
  :quality="0.9"
  :output-width="720"
/>
```

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| show | Visible (v-model:show) | boolean | false |
| src | Image URL | string | empty |
| aspect-ratio | Crop aspect ratio | number | 1 |
| crop-width | Crop width hint | string | 560rpx |
| max-zoom | Max zoom | number | 3 |
| is-show-rotate | Show rotate | boolean | true |
| export-type | Export type | png / jpg | png |
| quality | JPG quality | number | 0.92 |
| output-width | Output width px | number | 0 |
| cancel-text | Cancel label | string | Cancel |
| confirm-text | Confirm label | string | Done |
| title | Title | string | Crop |
| overlay-background | Overlay color | string | rgba(0,0,0,0.9) |
| z-index | z-index | number | 2100 |
| duration | Animation ms | number | 280 |
| is-lock-scroll | Lock scroll | boolean | true |
| aria-label | A11y label | string | Image cropper |

### Events

| Event | Description | Args |
|-------|-------------|------|
| update:show | Visibility | (show) |
| on-confirm | Confirm | (result) |
| on-cancel | Cancel | - |
| on-open | Opened | - |
| on-close | Closed | - |
| on-error | Failed | (message) |

### Methods

Via ref: `crop()` exports current view without closing.

## Accessibility

`role=dialog`, `aria-modal=true`; toolbar controls expose `aria-label`.
