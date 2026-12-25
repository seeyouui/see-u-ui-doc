---
layout: doc
outline: deep
title: Album
titleTemplate: SeeYouUI - Album
description: SeeYouUI SeeAlbum
iframeSrc: /pages/seeAlbum/index
---

# Album

> Image grid album with single/multi layout, max-count +N badge, and ImagePreview on tap.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     OK     |  OK  |   OK   |

## Examples

### Basic

```html:line-numbers {}
<see-album :urls="urls" />
```

### Two columns + max 4

```html:line-numbers {}
<see-album :urls="urls" :column="2" :max-count="4" />
```

### Disable preview

```html:line-numbers {}
<see-album :urls="urls" :is-preview="false" @on-click="onClick" />
```

## API

### Props

| Prop | Description | Type | Default |
|------|------|------|--------|
| urls | Image URLs | string[] | `[]` |
| column | Columns per row (1-5). The column count actually used is clamped between 1 and 5; 0 or another falsy value is treated as 3 | number | `3` |
| max-count | Max visible; 0 = unlimited | number | `0` |
| single-size | Single image size | string | `360rpx` |
| multiple-size | Multi tile size. Empty means the tile size is adaptive, with a 1:1 aspect ratio | string | empty |
| space | Gap | string | `8rpx` |
| fit | Image mode | AlbumFit | `aspectFill` |
| is-preview | Open preview on tap | boolean | `true` |
| radius | Border radius | string | `8rpx` |
| aria-label | Accessibility. Empty falls back to the fixed Chinese string `相册，共 N 张`, where N is the image count | string | empty |

### Events

| Event | Description | Callback args |
|------|------|------|
| on-click | Image tapped | `(payload: { index: number; url: string })` |
| on-preview-open | Preview opened | `(index: number)` |
| on-preview-close | Preview closed | - |
