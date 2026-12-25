---
layout: doc
outline: deep
title: Indicator 指示器
titleTemplate: SeeYouUI - Indicator 指示器
description: SeeYouUI 组件库 seeIndicator 指示器组件
iframeSrc: /pages/seeIndicator/index
---

# Indicator 指示器

独立页码/轮播指示器：支持 dots / line / number，横向或纵向排列，可选点击切换。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-indicator :count="5" v-model="current" />
</template>
```

## 可点击短线 / 数字

```vue
<template>
  <see-indicator :count="4" v-model="current" type="line" is-clickable />
  <see-indicator :count="6" v-model="current" type="number" is-clickable />
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| count | number | 0 | 指示点总数。向下取整并限制为不小于 0；无法转成数字或为 0 时按 0 处理 |
| modelValue | number | 0 | 当前下标（从 0 开始） |
| type | dots / line / number | dots | 样式 |
| direction | horizontal / vertical | horizontal | 方向 |
| isClickable | boolean | false | 是否可点击切换 |
| activeColor | string | var(--see-primary) | 激活色 |
| inactiveColor | string | var(--see-border-color) | 未激活色 |
| size | string | 16rpx | 尺寸 |
| gap | string | 12rpx | 间距 |
| ariaLabel | string | '' | 无障碍标签；为空时使用「指示器」 |

## Events

| 事件 | 说明 | 回调参数 |
|------|------|------|
| update:modelValue | v-model 更新 | `(index: number)` |
| onChange | 切换变化（仅 isClickable） | `(index: number)` |
| onClick | 点击某一项 | `(index: number)` |
