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
| aspect-ratio | Crop aspect ratio. After conversion to a number, a value that is not greater than 0, or that cannot be converted, is treated as 1 | number | 1 |
| crop-width | Crop width hint. The current implementation does not read this prop; the crop box width is about 78% of the shorter side of the stage, constrained by the aspect ratio | string | 560rpx |
| max-zoom | Max zoom | number | 3 |
| is-show-rotate | Show rotate | boolean | true |
| export-type | Export type | png / jpg | png |
| quality | JPG quality | number | 0.92 |
| output-width | Output width in px. When it is 0, H5 uses the crop area width in source-image pixels, and non-H5 uses the crop box display width. A result below 1 is treated as 1. The output height is derived from the width and the crop ratio | number | 0 |
| cancel-text | Cancel label (zh-CN: 取消) | string | (zh-CN) |
| confirm-text | Confirm label (zh-CN: 完成) | string | (zh-CN) |
| title | Title (zh-CN: 裁剪) | string | (zh-CN) |
| overlay-background | Overlay color | string | rgba(0,0,0,0.9) |
| z-index | z-index | number | 2100 |
| duration | Animation ms | number | 280 |
| is-lock-scroll | Lock scroll | boolean | true |
| aria-label | A11y label (zh-CN: 图片裁剪) | string | (zh-CN) |

### Events

| Event | Description | Args |
|-------|-------------|------|
| update:show | Visibility | (show) |
| on-confirm | Confirm | (result) |
| on-cancel | Cancel | - |
| on-open | Opened | - |
| on-close | Closed | - |
| on-error | Failed | (message) |


### result

| Field | Description |
|------|------|
| dataURL | H5 data URL; may be an empty string on Mini Programs and other non-H5 platforms |
| tempFilePath | Temporary path from `uni.canvasToTempFilePath` when available; may be an empty string on H5 |
| width / height | Output size (px) |


### Methods

Via ref: `crop()` exports current view without closing.


## Mini program notes

- Export canvas stays in the viewport (transparent, negative z-index). Moving it off-screen often makes `canvasToTempFilePath` blank/fail.
- Buffer size is set via canvas `width` / `height` attributes; draw prefers the local path from `getImageInfo`.
- Rotated export remaps the crop center on the uni canvas path; invalid crop regions emit `on-error`.

## Accessibility

`role=dialog`, `aria-modal=true`; toolbar controls expose `aria-label`.
