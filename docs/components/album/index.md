---
layout: doc
outline: deep
title: Album 相册
titleTemplate: SeeYouUI - Album 相册
description: SeeYouUI SeeAlbum
iframeSrc: /pages/seeAlbum/index
---

# Album 相册

> 图片宫格相册，支持单图/多图布局、最大展示数与 +N 角标，点击可联动 ImagePreview 全屏预览。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     OK     |  OK  |   OK   |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-album :urls="urls" />
```

### 两列 + 最多 4 张

```html:line-numbers {}
<see-album :urls="urls" :column="2" :max-count="4" />
```

### 关闭预览

```html:line-numbers {}
<see-album :urls="urls" :is-preview="false" @on-click="onClick" />
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| urls | 图片 URL 列表 | string[] | `[]` |
| column | 每行列数（1-5）。实际列数会限制在 1 到 5 之间；为 0 或其他假值时按 3 | number | `3` |
| max-count | 最多展示张数，0 不限制 | number | `0` |
| single-size | 单图边长 | string | `360rpx` |
| multiple-size | 多图边长（空则自适应） | string | empty |
| space | 间距 | string | `8rpx` |
| fit | 裁剪模式 | AlbumFit | `aspectFill` |
| is-preview | 点击打开预览 | boolean | `true` |
| radius | 圆角 | string | `8rpx` |
| aria-label | 无障碍；为空时使用「相册，共 N 张」，N 为图片数量 | string | empty |

### Events

| 事件名 | 说明 | 回调参数 |
|------|------|------|
| on-click | 点击图片 | `(payload: { index: number; url: string })` |
| on-preview-open | 打开预览 | `(index: number)` |
| on-preview-close | 关闭预览 | - |
