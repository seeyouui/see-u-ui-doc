---
layout: doc
outline: deep
title: Config 页面配置
titleTemplate: SeeYouUI - Config 页面配置
description: 使用 see-config 为小程序页面应用主题、主题色和全局骨架屏。
iframeSrc: /pages/seeSkeleton/index
---

# Config 页面配置

小程序中，在每个需要切换主题或显示全局骨架屏的页面根部放置一个 `<see-config>`，将页面内容放入默认插槽。

## 基本使用

下例使用 [uni_modules 配置](/config)。切换开关时，`useTheme` 更新明暗模式。小程序端的 `<see-config>` 会更新根容器的主题样式，并应用 `useThemeColor` 传来的 CSS 变量。详见[定制主题](/theme)。

```vue
<template>
  <see-config>
    <template #skeleton>
      <see-skeleton :rows="4" />
    </template>
    <text>深色模式</text>
    <switch :checked="isSwitchChecked" @change="changeSwitch" />
  </see-config>
</template>

<script setup>
import { useTheme } from '@/uni_modules/see-u-ui'

const { isSwitchChecked, changeSwitch } = useTheme()
</script>
```

## 全局骨架屏

小程序页面显示后，调用 `useSkeletonGlobal()` 返回的 `show()` 即可在页面上方显示全屏遮罩。示例中的 `#skeleton` 会显示四行占位内容。省略该插槽时，遮罩使用默认的全屏动画。

数据加载结束后，在 `finally` 中调用对应的 `hide()`。多个请求共用骨架屏时，计数归零后遮罩才会关闭。H5 和 App 端的 `<see-config>` 只渲染默认插槽，具体加载效果见[全局骨架屏](/components/skeleton-global/index)。

## API

### Props

组件没有自定义属性。

### Slots

| 插槽名 | 平台 | 用途 |
| --- | --- | --- |
| `default` | 全部 | 页面内容，显示遮罩时仍保留 |
| `skeleton` | 仅小程序 | 替换全屏骨架屏遮罩中的默认内容 |
