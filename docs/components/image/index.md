---
layout: doc
outline: deep
title: Image 图片
titleTemplate: SeeYouUI - Image 图片
description: SeeYouUI 是一个基于 uni-app 的高质量组件库，使用 TypeScript 开发，提供丰富组件与工具函数，帮助你快速构建跨平台应用。SeeImage 图片组件
iframeSrc: /pages/seeImage/index
---

# Image 图片

> 该组件基于 uni-app [`image`](https://uniapp.dcloud.net.cn/component/image.html) 组件进行二次封装，增强了图片展示能力，主要功能包括：
>
> - 支持 **懒加载** 与 **淡入动画**
> - 支持 **自定义圆角** 与 **遮罩层**
> - 支持 **图片预览** 模式
> - 支持 **加载失败** 与 **加载中** 占位
> - 支持 **默认插槽** 自定义覆盖内容

## 平台差异说明

| App（vue） | App（nvue） | H5  | 小程序 |
| ---------- | ----------- | --- | ------ |
| √          | √           | √   | √      |

## 基本使用

- 通过 `src` 设置图片资源地址。
- 通过 `width` 和 `height` 设置宽高（支持 px、% 等 CSS 单位）。

```html:line-numbers {}
<see-image src="https://www.seeuui.cn/logo.png" width="80px" height="80px" />
```

## 圆角设置

- 通过 `radius` 属性设置图片圆角，单位为 `px`。

```html:line-numbers {}
<see-image
  src="https://www.seeuui.cn/logo.png"
  width="80px"
  height="80px"
  :radius="40"
/>
```

## 遮罩层

- 设置 `showMask` 为 `true` 可开启遮罩层。
- `maskColor`: 自定义遮罩颜色。
- `maskOpacity`: 自定义遮罩透明度（0-1）。
- 常用于图片选中状态或背景图变暗处理。

```html:line-numbers {}
<see-image
  src="..."
  showMask
  maskColor="#000"
  :maskOpacity="0.3"
/>

<see-image
  src="..."
  showMask
  maskColor="#3ca7ff"
  :maskOpacity="0.4"
/>
```

## 图片预览

- 开启 `previewMode` 后，点击图片将触发预览（通常是大图查看）。
- 可配合 `preview-tip` 设置提示文字（部分场景下使用）。

```html:line-numbers {}
<see-image
  src="https://www.seeuui.cn/logo.png"
  width="200px"
  height="200px"
  previewMode
  preview-tip="点击图片预览大图"
/>
```

## 动画与懒加载

- `lazyLoad`: 开启图片懒加载（仅在滚动到视口时加载）。
- `fadeInDuration`: 设置图片加载成功后的淡入动画时长（毫秒），默认为 `300ms`。
- `loading-text`: 设置加载过程中的占位文字。

```html:line-numbers {}
<see-image src="..." :fadeInDuration="100" />
<see-image src="..." :lazyLoad="true" loading-text="图片加载中..." />
```

## 自定义内容（插槽）

- 组件提供默认 `slot`，子元素将层叠在图片上方。
- 配合 `showMask` 使用，可轻松实现“图片+文字标题”的卡片效果。

```html:line-numbers {}
<see-image src="..." width="200px" height="200px" showMask :maskOpacity="0.4">
  <view class="custom-content" style="color: #fff; text-align: center;">
    <text>自定义标题</text>
  </view>
</see-image>
```

## 错误处理

- 监听 `onError` 事件可捕获加载失败的情况，通常用于替换默认图或统计日志。

```html:line-numbers {}
<see-image src="https://invalid-url.com/err.jpg" @onError="handleImageError" />
```

## API

### Props

| 参数名              | 说明                                 | 类型                      | 默认值          | 可选值                                                                                      | 平台差异 |
| ------------------- | ------------------------------------ | ------------------------- | --------------- | ------------------------------------------------------------------------------------------- | -------- |
| src                 | 图片资源地址                         | `string`                  | `''`            | -                                                                                           | -        |
| width               | 图片宽度                             | `string`                  | `'100%'`        | 任意合法 CSS 尺寸                                                                           | -        |
| height              | 图片高度                             | `string`                  | `'100%'`        | 任意合法 CSS 尺寸                                                                           | -        |
| mode                | 图片裁剪、缩放的模式                 | `string`                  | `'scaleToFill'` | 参考 [uni-app image mode](https://uniapp.dcloud.net.cn/component/image.html#mode)           | -        |
| radius              | 圆角大小（`px`）                     | `number`                  | `0`             | -                                                                                           | -        |
| lazyLoad            | 是否开启图片懒加载                   | `boolean`                 | `true`          | `true`、`false`                                                                           | 小程序 / App 原生支持 |
| previewMode         | 是否开启点击全屏预览模式             | `boolean`                 | `false`         | `true`、`false`                                                                           | -        |
| previewTip          | 预览模式下的提示文字；为空时使用语言包：中文「点击图片预览」，英文「Click to preview」 | `string`                  | `''`            | -                                                                                           | -        |
| showMask            | 是否显示遮罩层                       | `boolean`                 | `false`         | `true`、`false`                                                                           | -        |
| maskColor           | 遮罩层颜色                           | `string`                  | `'#000'`        | 任意 CSS 颜色                                                                               | -        |
| maskOpacity         | 遮罩层透明度                         | `number`                  | `0.3`           | `0 ~ 1`                                                                                     | -        |
| fadeInDuration      | 图片加载成功后的淡入时间（`ms`）     | `number`                  | `300`           | -                                                                                           | -        |
| loadingText         | 加载中显示的文字；为空时使用语言包：中文「加载中...」，英文「Loading...」 | `string`                  | `''`            | -                                                                                           | -        |
| showErrorImage      | 加载失败时是否显示自定义错误占位图   | `boolean`                 | `false`         | `true`、`false`                                                                           | -        |
| errorImage          | 加载失败时显示的备用图片地址         | `string`                  | `''`            | -                                                                                           | -        |
| errorText           | 加载失败时显示的提示文字；为空时使用语言包：中文「图片加载失败」，英文「Failed to load image」 | `string`                  | `''`            | -                                                                                           | -        |
| showMenuByLongpress | 长按图片是否显示识别小程序码菜单     | `boolean`                 | `true`          | `true`、`false`                                                                           | 仅微信小程序 |
| customStyle         | 自定义容器内联样式                   | `Record<string, any> \| null` | `null`     | -                                                                                           | -        |

### Events

| 事件名      | 说明               | 回调参数 | 平台差异说明 |
| ----------- | ------------------ | -------- | ------------ |
| onClick     | 点击图片时触发     | `-`      | -            |
| onLongpress | 长按图片时触发     | `-`      | -            |
| onLoad      | 图片加载完成时触发 | `-`      | -            |
| onError     | 图片加载失败时触发 | `-`      | -            |

### Slots

| 插槽名  | 说明                                                   |
| ------- | ------------------------------------------------------ |
| default | 自定义图片上方的内容（如文字、图标），常配合遮罩层使用 |

### Expose

通过 `ref` 可调用以下实例方法：

| 方法名          | 说明                                                   | 类型             |
| --------------- | ------------------------------------------------------ | ---------------- |
| reload          | 强制重新挂载并重新加载图片（即使图片已缓存也能触发 `onLoad`） | `() => void`     |
| getLoadingState | 获取当前是否处于加载中状态                             | `() => boolean`  |
| getErrorState   | 获取当前是否处于加载失败状态                           | `() => boolean`  |

### 跨平台说明

- **微信小程序**：`showMenuByLongpress` 默认为 `true`，支持长按识别二维码/小程序码；`lazyLoad` 在 `<scroll-view>` 或页面滚动中生效。
- **H5 / App**：若图片加载失败后需重试，可通过 `ref.reload()` 强制重新挂载 `<image>` 触发重新请求。
