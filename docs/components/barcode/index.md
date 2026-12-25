---
layout: doc
outline: deep
title: Barcode 条形码
titleTemplate: SeeYouUI - Barcode 条形码
description: SeeYouUI 组件库 seeBarcode 条形码组件
iframeSrc: /pages/seeBarcode/index
---

# Barcode 条形码

> 依赖无关的 Code128（子集 B）条形码，SVG 跨端渲染，适合单号、票务与商品编码展示。

## 平台差异说明

| App（vue） | App（nvue） | H5  | 小程序 |
| :--------: | :---------: | :--: | :----: |
|     √      |      √      |  √   |   √    |

## 基本使用

- 通过 `value` 传入条码内容（ASCII 32–126）。
- 默认显示可读文字。

```html:line-numbers {}
<see-barcode value="SEE-U-UI-2026" />
```

## 颜色与尺寸

- `color` / `backgroundColor` 控制前景与背景。
- `width` / `height` 控制整体宽度与条码高度。

```html:line-numbers {}
<see-barcode value="ABC-12345" color="#3c9cff" :height="100" :width="280" />
```

## 隐藏文字 / 边框

```html:line-numbers {}
<see-barcode value="NO-TEXT-001" :is-show-text="false" />
<see-barcode value="BORDER-7788" is-bordered />
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| value | 条码内容（Code128B） | `string` | `''` |
| format | 编码格式 | `'code128'` | `'code128'` |
| width | 宽度。数字会拼上 `px` 作为 CSS 宽度；字符串原样作为 CSS 宽度。生成条码时字符串按 parseInt 取像素，解析结果为 0 或无法解析时按 240 | `number \| string` | `240` |
| height | 条码高度。数字按像素使用；字符串按 parseInt 取像素，解析结果为 0 或无法解析时按 80 | `number \| string` | `80` |
| color | 前景色 | `string` | `'#000000'` |
| backgroundColor | 背景色 | `string` | `'#ffffff'` |
| quietZone | 静区模块数 | `number` | `10` |
| isShowText | 是否显示可读文字 | `boolean` | `true` |
| isBordered | 是否显示边框 | `boolean` | `false` |
| ariaLabel | 无障碍标签 | `string` | `'条形码'` |

### Events

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| onClick | 点击条码 | — |
| onError | 编码失败 | `(error: Error)` | 仅在 `value` 变化且新值无法编码时触发。初始值无法编码时不会触发，此时不渲染条码图片 |
