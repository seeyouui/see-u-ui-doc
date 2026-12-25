---
layout: doc
outline: deep
title: Qrcode 二维码
titleTemplate: SeeYouUI - Qrcode 二维码
description: SeeYouUI seeQrcode 二维码
iframeSrc: /pages/seeQrcode/index
---

# Qrcode 二维码

依赖无关的二维码：字节模式编码，支持 L/M/Q/H 纠错，SVG 跨端渲染，可设尺寸、颜色、边距、边框与中心图标。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     OK     |  OK  |   OK   |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-qrcode value="https://www.seeuui.cn" />
```

### 颜色与尺寸

```html:line-numbers {}
<see-qrcode value="https://www.seeuui.cn" color="#3c9cff" :size="180" />
```

### 纠错级别

```html:line-numbers {}
<see-qrcode value="SeeYouUI" error-level="H" />
```

### 边框

```html:line-numbers {}
<see-qrcode value="https://www.seeuui.cn" is-bordered />
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| value | 内容 | string | '' | 按 UTF-8 字节编码。版本最高为 10，超出当前纠错级别容量时编码失败，不渲染二维码图片：L 最多 271 字节，M 最多 213 字节，Q 最多 151 字节，H 最多 119 字节 |
| size | 尺寸。字符串原样作为 CSS 尺寸；生成二维码时字符串按 parseInt 取像素，解析结果为 0 或无法解析时按 160 | number \| string | 160 |
| color | 前景色 | string | #000000 |
| background-color | 背景色 | string | #ffffff |
| error-level | 纠错级别 | L \| M \| Q \| H | M |
| margin | 静区模块数 | number | 2 |
| is-bordered | 边框 | boolean | false |
| icon | 中心图标 | string | - |
| icon-size | 图标尺寸。数字会拼上 `px`；字符串原样作为 CSS 尺寸 | number \| string | 40 |
| aria-label | 无障碍标签 | string | 二维码 |

### Events

| 事件名 | 说明 | 回调 |
|--------|------|------|
| on-click | 点击 | () |

## 无障碍

`role=img` + `aria-label`。

## 说明

- 支持版本 1–10（约 271 字节 @L）；超长内容会抛错，请缩短文案或降低纠错级别。
- 渲染为 SVG data-url，H5 / 小程序 / App 通用；中心图标请配合较高纠错级别（如 H）。
