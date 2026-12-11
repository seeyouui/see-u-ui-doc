---
layout: doc
outline: deep
title: Divider 分割线
titleTemplate: SeeYouUI - Divider 分割线
description: SeeYouUI 组件库 seeDivider 分割线组件
iframeSrc: /pages/seeDivider/index
---

# Divider 分割线

用于内容区块分隔。支持中间文案、左右对齐、虚线与 hairline；纯线条场景可继续使用 [Line](/components/line/)。

## 基础用法

```vue
<template>
  <see-divider />
  <see-divider content="文本" />
  <see-divider>
    <text>自定义插槽</text>
  </see-divider>
</template>
```

## 文案位置

```vue
<template>
  <see-divider content="左侧" content-position="left" />
  <see-divider content="中间" content-position="center" />
  <see-divider content="右侧" content-position="right" />
</template>
```

## 虚线 / 粗线

```vue
<template>
  <see-divider content="虚线" is-dashed />
  <see-divider content="粗线" :is-hairline="false" />
</template>
```

## 垂直分割

```vue
<template>
  <view style="display:flex;align-items:center">
    <text>左</text>
    <see-divider is-vertical />
    <text>右</text>
  </view>
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| isDashed | boolean | `false` | 虚线 |
| isHairline | boolean | `true` | 0.5px 细线 |
| isVertical | boolean | `false` | 垂直分割（不渲染文案） |
| contentPosition | `'left' \| 'center' \| 'right'` | `'center'` | 文案位置 |
| content | string | `''` | 文案（也可用默认插槽） |
| lineColor | string | `var(--see-border-four-color)` | 线条颜色 |
| textColor | string | `var(--see-tips-color)` | 文案颜色 |
| fontSize | string | `'26rpx'` | 文案字号 |
| margin | string | `'0'` | 外边距 |
| verticalHeight | string | `'32rpx'` | 垂直高度 |
| ariaLabel | string | `''` | 无障碍标签 |

## 无障碍

根节点 `role="separator"`，`aria-orientation` 随方向变化。
