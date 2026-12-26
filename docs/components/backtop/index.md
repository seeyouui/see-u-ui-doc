---
layout: doc
outline: deep
title: BackTop 返回顶部
titleTemplate: SeeYouUI - BackTop 返回顶部
description: SeeYouUI 组件库 seeBackTop 返回顶部组件
iframeSrc: /pages/seeBackTop/index
---

# BackTop 返回顶部

长页面的浮动"回到顶部"按钮。滚动超过阈值自动显示，点击平滑滚动到顶部。

> 跨端支持：H5 监听 `window` 的 scroll 事件；小程序 / App 端使用 `@dcloudio/uni-app` 的 `onPageScroll` 页面级生命周期。H5 端使用 `requestAnimationFrame` 节流，避免高频触发。

模板标签为 `<see-backtop />`。从源码或支持该组件的包具名导入时，使用 `SeeBackTop`，注意大写的 `T`。使用 Vite 自动导入时，请参阅[解析器配置](/config)。

## 基础用法

```vue
<template>
  <see-backtop />
</template>
```

## 自定义位置

```vue
<template>
  <see-backtop :right="50" :bottom="100" />
</template>
```

## 自定义图标

```vue
<template>
  <see-backtop>
    <view class="custom-btn">
      <text>TOP</text>
    </view>
  </see-backtop>
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| visibilityHeight | number | `200` | 显示阈值（px），滚动超过此值显示按钮 |
| right | number | `20` | 距离右边的距离（px） |
| bottom | number | `80` | 距离底部的距离（px） |
| zIndex | number | `999` | 层级 |
| duration | number | `300` | 滚动动画时长（ms） |
| target | string | `''` | 指定滚动容器选择器（保留字段，当前实现以页面/window 滚动为准） |
| isCustom | boolean | `false` | 是否使用自定义插槽 |
| ariaLabel / aria-label | string | `'回到顶部'` | 无障碍标签 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| onClick | - | 点击事件 |

## Slots

| 插槽名 | 说明 |
|--------|------|
| default | 自定义按钮内容 |

## 无障碍

按钮带有 `role=button` 与 `aria-label`；显示时可聚焦（`tabindex=0`，隐藏时为 `-1`），H5 下聚焦后按 Enter 或空格键等同于点击。`visibilityHeight` 变化后会按最近一次滚动位置重新判断是否显示（see-u-ui #236）。 非有限的滚动位置按 0 处理；`visibilityHeight` 不是有限数字时按 200 处理。卸载后的滚动回调不会再更新显示状态。
