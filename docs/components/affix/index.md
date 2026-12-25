---
layout: doc
outline: deep
title: Affix 固钉
titleTemplate: SeeYouUI - Affix 固钉
description: SeeYouUI 组件库 seeAffix 固钉组件
iframeSrc: /pages/seeAffix/index
---

# Affix 固钉

将元素固钉在视口顶部或底部。支持 offsetTop / offsetBottom、容器边界与 scroll-view 联动。简单吸顶也可使用 [Sticky](/components/sticky/)。

> 跨端支持：H5 监听 window 的 scroll 事件；小程序 / App 使用 onPageScroll 页面滚动。scroll-view 内请绑定 scroll-top，或在 scroll-view 的 @scroll 时调用 check()。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 吸顶

```vue
<template>
  <see-affix>
    <view>固钉内容</view>
  </see-affix>
</template>
```

## 自定义顶部偏移

```vue
<template>
  <see-affix :offset-top="80">
    <view>距离顶部 80px 吸顶</view>
  </see-affix>
</template>
```

## 吸底

传入 offset-bottom（含 0）后进入吸底模式：

```vue
<template>
  <see-affix :offset-bottom="0">
    <view>底部固钉</view>
  </see-affix>
</template>
```

## scroll-view 内使用

```vue
<template>
  <scroll-view scroll-y @scroll="onScroll">
    <view id="box">
      <see-affix container="#box" :scroll-top="scrollTop">
        <view>固钉内容</view>
      </see-affix>
    </view>
  </scroll-view>
</template>
```


## 滚动测量

- 组件卸载时会取消尚未执行的滚动测量帧。卸载之后才完成的测量回调不会再更新状态，也不会触发 `onChange` 或 `onScroll`。
- 一次测量尚未结束时如果又收到新的滚动位置，组件会记下最新位置，并在当前测量结束后再测一次，不会丢掉这次滚动。
- `offsetTop`、`offsetBottom` 或 `container` 变化后会重新测量，避免固钉位置或容器边界停留在旧值。若此时 `scrollTop` 是数字，会用这个滚动位置重新测量。
- 处于固钉状态时把 `isEnabled` 设为 `false`，会取消固钉，并触发 `onChange(false)` 和 `onScroll`（`isFixed` 为 `false`）。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| offsetTop | number | 0 | 吸顶偏移 (px)；与 offsetBottom 互斥，优先吸底 |
| offsetBottom | number | — | 吸底偏移 (px)；传入后（含 0）进入吸底模式 |
| zIndex | number | 99 | 层级 |
| isEnabled | boolean | true | 是否开启固钉 |
| container | string | '' | 容器选择器，限制不超出容器边界 |
| scrollTop | number | — | scroll-view 联动的滚动位置 (px) |

## Events

| 事件 | 说明 |
|------|------|
| onScroll | 滚动时触发，参数 { isFixed, scrollTop } |
| onChange | 固钉状态变化，参数 isFixed |

## Methods

| 方法 | 说明 |
|------|------|
| check | 手动触发检测（scroll-view @scroll 时调用），参数 scrollTop? |

## Slots

| 名称 | 说明 |
|------|------|
| default | 固钉内容 |
