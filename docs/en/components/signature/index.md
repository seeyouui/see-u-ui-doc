---
layout: doc
outline: deep
title: Signature
titleTemplate: SeeYouUI - Signature
description: SeeYouUI SeeSignature handwriting pad
iframeSrc: /pages/seeSignature/index
---

# Signature

> Handwriting signature pad with pen color/width, clear, and image export.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Examples

### Basic

```html:line-numbers {}
<see-signature ref="signRef" placeholder="Sign here" @on-change="onChange" />
<see-button title="Clear" @click="signRef?.clear()" />
```


## Drawing

- The canvas accepts both touch and mouse drawing. A touch event with no touch point is ignored, so the stroke is not drawn at the top-left corner.
- A cancelled touch (`touchcancel`) ends the current stroke. Setting `isDisabled` to `true` while drawing also ends the current stroke.
- On H5 only, releasing the mouse outside the canvas also ends the current stroke.
- Canvas drawing cannot use CSS variables directly. When `penColor` or `backgroundColor` is `var(...)`, H5 resolves it to the computed color, and mini programs use the fallback color inside `var()` when one is provided.

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| width | Width | `string` | `'100%'` |
| height | Height | `string` | `'400rpx'` |
| pen-color | Stroke color. Empty falls back to `var(--see-text-color, #323233)` | `string` | `''` |
| pen-width | Stroke width (px) | `number` | `3` |
| background-color | Background | `string` | `var(--see-bg-color, #ffffff)` |
| is-disabled | Disabled | `boolean` | `false` |
| export-type | Export type | `'png' \| 'jpg'` | `'png'` |
| placeholder | Empty hint | `string` | `''` |

### Events

| Event | Description | Callback Parameters |
|------|-------------|---------------------|
| on-start / on-end | Writing started / ended | `-` |
| on-clear | Cleared | `-` |
| on-change | Whether the pad has ink | `(hasContent: boolean)` |

### Methods

| Method | Description | Return |
|------|-------------|--------|
| clear | Clear pad | - |
| isEmpty | Whether empty | `boolean` |
| toDataURL | Export image (H5 dataURL; MP/App temp path) | `Promise<string>` |
| toTempFilePath | Mini Program / App temp path (empty on H5) | `Promise<string>` |
