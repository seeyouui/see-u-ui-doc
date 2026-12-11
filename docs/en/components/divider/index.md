---
layout: doc
outline: deep
title: Divider
titleTemplate: SeeYouUI - Divider
description: SeeYouUI Divider with optional content
iframeSrc: /pages/seeDivider/index
---

# Divider

Section divider with optional content. Use [Line](/en/components/line/) for a plain rule without text.

## Basic

```vue
<template>
  <see-divider />
  <see-divider content="Text" />
</template>
```

## Content position

```vue
<template>
  <see-divider content="Left" content-position="left" />
  <see-divider content="Center" content-position="center" />
  <see-divider content="Right" content-position="right" />
</template>
```

## Dashed / solid

```vue
<template>
  <see-divider content="Dashed" is-dashed />
  <see-divider content="Solid" :is-hairline="false" />
</template>
```

## Vertical

```vue
<template>
  <view style="display:flex;align-items:center">
    <text>Left</text>
    <see-divider is-vertical />
    <text>Right</text>
  </view>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| isDashed | boolean | `false` | Dashed line |
| isHairline | boolean | `true` | 0.5px hairline |
| isVertical | boolean | `false` | Vertical (no content) |
| contentPosition | `'left' \| 'center' \| 'right'` | `'center'` | Content alignment |
| content | string | `''` | Text (or default slot) |
| lineColor | string | border token | Line color |
| textColor | string | tips token | Text color |
| fontSize | string | `'26rpx'` | Font size |
| margin | string | `'0'` | Margin |
| verticalHeight | string | `'32rpx'` | Vertical height |
| ariaLabel | string | `''` | Accessibility label |

## Accessibility

Root uses `role="separator"` with matching `aria-orientation`.
