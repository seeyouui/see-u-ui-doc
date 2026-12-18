---
layout: doc
outline: deep
title: Drawer 抽屉
titleTemplate: SeeYouUI - Drawer 抽屉
description: SeeYouUI 组件库 seeDrawer 抽屉组件
iframeSrc: /pages/seeDrawer/index
---

# Drawer 抽屉

侧边抽屉面板：从左侧或右侧滑出，支持标题栏、关闭按钮、页脚插槽与自定义宽度。底层基于 [Popup](/components/popup/)。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-button title="打开抽屉" @click="show = true" />
  <see-drawer v-model:show="show" title="菜单">
    <view style="padding: 24rpx;">抽屉内容</view>
  </see-drawer>
</template>
```

## 右侧打开

```vue
<template>
  <see-drawer v-model:show="show" placement="right" size="60%" title="详情">
    <view style="padding: 24rpx;">右侧抽屉</view>
  </see-drawer>
</template>
```

## 自定义宽度

`size` 支持百分比字符串或数字（px）：

```vue
<template>
  <see-drawer v-model:show="show" :size="480" title="筛选">
    <view style="padding: 24rpx;">宽度 480px</view>
  </see-drawer>
</template>
```

## 页脚操作区

```vue
<template>
  <see-drawer v-model:show="show" title="筛选">
    <view style="padding: 24rpx;">筛选内容</view>
    <template #footer>
      <see-button title="重置" size="small" />
      <see-button title="确认" type="primary" size="small" />
    </template>
  </see-drawer>
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| show | boolean | false | 是否显示（v-model:show） |
| placement | `'left' \| 'right'` | `'left'` | 打开方向 |
| size | string \| number | `'70%'` | 抽屉宽度；数字按 px |
| title | string | `''` | 标题文字 |
| isShowHeader | boolean | false | 是否强制显示标题栏 |
| isShowCloseBtn | boolean | true | 是否显示关闭按钮 |
| isOverlay | boolean | true | 是否显示遮罩 |
| isCloseOnClickOverlay | boolean | true | 点击遮罩是否关闭 |
| isLockScroll | boolean | true | 是否锁定背景滚动 |
| isSafeArea | boolean | true | 是否适配底部安全区 |
| zIndex | number | 1000 | 层级 |
| duration | number | 300 | 动画时长 (ms) |
| beforeClose | `() => boolean \| Promise<boolean>` \| null | null | 关闭前钩子，返回 false 阻止关闭 |
| ariaLabel | string | `''` | 对话框无障碍标签；为空时使用 title，title 也为空时使用「抽屉」 |

## Events

| 事件 | 说明 |
|------|------|
| update:show | v-model:show 更新 |
| onOpen | 打开时触发 |
| onOpened | 打开动画结束 |
| onClose | 关闭时触发 |
| onClosed | 关闭动画结束 |
| onClickOverlay | 点击遮罩 |
| onClickClose | 点击关闭按钮 |

## Methods

| 方法 | 说明 |
|------|------|
| open | 打开抽屉 |
| close | 关闭抽屉 |

## Slots

| 名称 | 说明 |
|------|------|
| default | 抽屉主体内容 |
| header | 自定义标题栏 |
| footer | 底部操作区 |
| close | 自定义关闭按钮 |
