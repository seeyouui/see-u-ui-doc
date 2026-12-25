---
layout: doc
outline: deep
title: Sticky 吸顶
titleTemplate: SeeYouUI - Sticky 吸顶
description: SeeYouUI 组件库 SeeSticky 吸顶组件
iframeSrc: /pages/seeSticky/index
---

# Sticky 吸顶

> 使元素在页面滚动时固定在指定位置，常用于导航栏、标题栏等场景。

> 跨端支持：H5 监听 window scroll；小程序/App 页面用 onPageScroll。scroll-view 内请绑定 scroll-top 或调用 check()。container 可限制不超出容器底部。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-sticky>
  <view>吸顶内容</view>
</see-sticky>
```

### scroll-view 内吸顶

```html:line-numbers {}
<scroll-view scroll-y @scroll="onScroll">
  <view id="box">
    <see-sticky container="#box" :scroll-top="scrollTop">
      <view>吸顶内容</view>
    </see-sticky>
  </view>
</scroll-view>
```

### 自定义偏移距离

```html:line-numbers {}
<see-sticky :offset-top="50">
  <view>距离顶部 50px 吸顶</view>
</see-sticky>
```

## 滚动测量

- 组件卸载时会取消尚未执行的滚动测量帧。卸载之后才完成的测量回调不会再更新状态，也不会触发 `onScroll`。
- 一次测量尚未结束时如果又收到新的滚动位置，组件会记下最新位置，并在当前测量结束后再测一次，不会丢掉这次滚动。
- `offsetTop` 或 `container` 变化后会重新测量，避免吸顶的 `top` 或容器边界停留在旧值。若此时传入了 `scrollTop`，会用这个滚动位置重新测量。

## API

### Props

| 参数 | 说明 | 类型 | 默认值 | 可选值 |
|------|------|------|--------|--------|
| offset-top | 吸顶时距离顶部距离(px) | `number` | `0` | - |
| z-index | 层级 | `number` | `99` | - |
| is-enabled | 是否开启吸顶 | `boolean` | `true` | true / false |
| container | 容器选择器（吸顶不超出容器底部） | `string` | - | - |
| scroll-top | scroll-view 联动的滚动位置(px) | `number` | - | - |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| onScroll | 滚动时触发 | `{ isFixed: boolean, scrollTop: number }` |

### Methods

| 方法名 | 说明 | 参数 |
|--------|------|------|
| check | 手动触发吸顶检测（scroll-view @scroll 时调用） | scrollTop?: number |

### Slots

| 名称 | 说明 |
|------|------|
| default | 吸顶内容 |
