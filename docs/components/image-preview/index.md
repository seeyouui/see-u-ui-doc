---
layout: doc
outline: deep
title: ImagePreview 图片预览
titleTemplate: SeeYouUI - ImagePreview 图片预览
description: SeeYouUI 组件库 SeeImagePreview 图片预览组件
iframeSrc: /pages/seeImagePreview/index
---

# ImagePreview 图片预览

> 全屏图片预览，支持左右滑动、页码指示、关闭按钮与点击关闭，H5 / 小程序 / App 通用。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 代码示例

### 基础用法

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

### 点击图片不关闭

```html:line-numbers {}
<see-image-preview v-model:show="show" :images="images" :is-close-on-click-image="false" />
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| show / v-model:show | 是否显示 | `boolean` | `false` |
| images | 图片 URL 列表 | `string[]` | `[]` |
| start-position | 起始位置（从 0 开始） | `number` | `0` |
| is-show-index | 是否显示页码 | `boolean` | `true` |
| is-show-close-btn | 是否显示关闭按钮 | `boolean` | `true` |
| is-close-on-click-image | 点击图片是否关闭 | `boolean` | `true` |
| is-close-on-click-overlay | 点击遮罩是否关闭 | `boolean` | `true` |
| is-loop | 是否循环 | `boolean` | `true` |
| overlay-background | 遮罩背景色 | `string` | `'rgba(0, 0, 0, 0.9)'` |
| z-index | 层级 | `number` | `2000` |
| duration | 动画时长 ms | `number` | `300` |
| is-lock-scroll | 是否锁定背景滚动 | `boolean` | `true` |
| mode | 图片裁剪模式 | `string` | `'aspectFit'` |
| aria-label | 无障碍标签 | `string` | `'图片预览'` |

### Events

| 事件名 | 说明 | 回调参数 |
|------|------|--------|
| on-change | 切换图片 | `(index: number)` |
| on-open / on-close | 打开/关闭 | - |

### Slots

| 名称 | 说明 | 作用域 |
|------|------|--------|
| default | 自定义覆盖层内容 | `{ index, image }` |
