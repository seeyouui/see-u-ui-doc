---
layout: doc
outline: deep
title: ImagePreview 图片预览
titleTemplate: SeeYouUI - ImagePreview 图片预览
description: SeeYouUI 组件库 SeeImagePreview 图片预览组件
iframeSrc: /pages/seeImagePreview/index
---

# ImagePreview 图片预览

> 全屏图片预览，支持左右滑动、双击/捏合缩放、页码指示、关闭按钮与点击关闭，H5 / 小程序 / App 通用。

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

### 禁用缩放

```html:line-numbers {}
<see-image-preview v-model:show="show" :images="images" :is-zoomable="false" />
```

### 自定义最大缩放

```html:line-numbers {}
<see-image-preview
  v-model:show="show"
  :images="images"
  :max-zoom="4"
  :double-tap-zoom="2.5"
  @on-scale="onScale"
/>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| show / v-model:show | 是否显示 | `boolean` | `false` |
| images | 图片 URL 列表 | `string[]` | `[]` |
| start-position | 起始位置（从 0 开始）。打开时以及显示中修改该值时，会限制在 0 到最后一张之间；没有图片时为 0 | `number` | `0` |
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
| is-zoomable | 是否允许双击/捏合缩放 | `boolean` | `true` |
| max-zoom | 最大缩放倍数。不大于 1 时按 3 处理；缩放倍数限制在 1 到该上限之间 | `number` | `3` |
| double-tap-zoom | 双击目标缩放倍数。不大于 1 时按 2 处理；结果再限制在 1 到最大缩放倍数之间 | `number` | `2` |
| aria-label | 无障碍标签 | `string` | `'图片预览'` |

### Events

| 事件名 | 说明 | 回调参数 |
|------|------|--------|
| on-change | 切换图片 | `(index: number)` |
| on-open | 打开 | - |
| on-close | 关闭 | - |
| on-scale | 缩放变化 | `(scale: number)` |
| update:show | 显示状态同步 | `(show: boolean)` |

### Slots

| 名称 | 说明 | 作用域参数 |
|------|------|--------|
| default | 自定义覆盖层 | `{ index, image, scale }` |
