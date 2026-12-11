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

## Examples

```html:line-numbers {}
<see-signature ref="signRef" placeholder="Sign here" />
```

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| width | Width | `string` | `'100%'` |
| height | Height | `string` | `'400rpx'` |
| pen-color | Stroke color | `string` | `#323233` |
| pen-width | Stroke width (px) | `number` | `3` |
| background-color | Background | `string` | `#ffffff` |
| is-disabled | Disabled | `boolean` | `false` |
| export-type | Export type | `'png' \| 'jpg'` | `'png'` |
| placeholder | Empty hint | `string` | `''` |

### Methods

| Method | Description |
|------|-------------|
| clear | Clear pad |
| isEmpty | Whether empty |
| toDataURL | Export image (H5 dataURL; MP/App temp path) |
| toTempFilePath | Mini Program / App temp path (empty on H5) | `Promise<string>` |
