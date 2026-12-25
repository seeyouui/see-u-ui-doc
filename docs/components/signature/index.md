---
layout: doc
outline: deep
title: Signature 签名板
titleTemplate: SeeYouUI - Signature 签名板
description: SeeYouUI 组件库 SeeSignature 签名板组件
iframeSrc: /pages/seeSignature/index
---

# Signature 签名板

> 手写签名板。支持笔触颜色/宽度、清空与导出图片，适用于合同签署、确认回执等场景。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-signature ref="signRef" placeholder="请在此签名" @on-change="onChange" />
<see-button title="清空" @click="signRef?.clear()" />
```


## 书写

- 画布同时支持触摸和鼠标书写。触摸事件没有触点时会忽略，不会把笔迹画到左上角。
- 触摸取消（`touchcancel`）会结束当前这一笔。书写过程中把 `isDisabled` 设为 `true` 也会结束当前这一笔。
- 仅在 H5 上，鼠标在画布外松开时也会结束当前这一笔。
- 画布不能直接使用 CSS 变量。`penColor` 或 `backgroundColor` 为 `var(...)` 时，H5 会解析成计算后的颜色；小程序端在 `var()` 写了兜底色时使用该兜底色。

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| width | 宽度 | `string` | `'100%'` |
| height | 高度 | `string` | `'400rpx'` |
| pen-color | 笔触颜色；为空时使用 `var(--see-text-color, #323233)` | `string` | `''` |
| pen-width | 笔触宽度（px） | `number` | `3` |
| background-color | 背景色 | `string` | `var(--see-bg-color, #ffffff)` |
| is-disabled | 是否禁用 | `boolean` | `false` |
| export-type | 导出类型 | `'png' \| 'jpg'` | `'png'` |
| placeholder | 空板提示 | `string` | `''` |

### Events

| 事件名 | 说明 | 回调参数 |
|------|------|--------|
| on-start / on-end | 开始/结束书写 | - |
| on-clear | 清空 | - |
| on-change | 是否有笔迹 | `(hasContent: boolean)` |

### Methods

| 方法名 | 说明 | 返回值 |
|------|------|--------|
| clear | 清空 | - |
| isEmpty | 是否为空 | `boolean` |
| toDataURL | 导出图片（H5 为 dataURL；小程序/App 为临时路径） | `Promise<string>` |
| toTempFilePath | 小程序/App 导出临时路径（H5 为空串） | `Promise<string>` |
