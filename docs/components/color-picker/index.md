---
layout: doc
outline: deep
title: ColorPicker 颜色选择器
titleTemplate: SeeYouUI - ColorPicker 颜色选择器
description: SeeYouUI seeColorPicker 颜色选择器
iframeSrc: /pages/seeColorPicker/index
---

# ColorPicker 颜色选择器

HSV 面板 + 色相条，可选 Alpha 与预设色板，输出 hex。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     OK     |  OK  |   OK   |

## 代码示例

### 基础

```html:line-numbers {}
<see-color-picker v-model="color" />
```

### 透明度

```html:line-numbers {}
<see-color-picker v-model="color" is-show-alpha />
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| model-value / v-model | 颜色 hex | string | #3c9cff |
| is-show-hue | 色相条 | boolean | true |
| is-show-alpha | 透明度 | boolean | false |
| swatches | 预设色 | string[] | [] |
| width | 宽度 | number \| string | 100% |
| panel-height | 面板高度 | number \| string | 160 |
| is-disabled | 禁用 | boolean | false |
| aria-label | 无障碍 | string | 颜色选择器 |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|------|
| update:modelValue | 双向绑定 | `(value: string)` |
| on-change | 拖动变化 | `(value: string)` |
| on-finish | 松手完成 | `(value: string)` |
