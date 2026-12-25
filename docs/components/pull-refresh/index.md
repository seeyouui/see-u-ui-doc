---
layout: doc
outline: deep
title: PullRefresh 下拉刷新
titleTemplate: SeeYouUI - PullRefresh 下拉刷新
description: SeeYouUI 组件库 SeePullRefresh 下拉刷新组件
iframeSrc: /pages/seePullRefresh/index
---

# PullRefresh 下拉刷新

> 下拉刷新容器。支持自定义文案/插槽、阻尼与触发距离、成功态提示，以及 `v-model:refreshing` / `finish()` 控制刷新结束。跨端触摸实现，可配合 `scrollTop` 在 scroll-view 内使用。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-pull-refresh v-model:refreshing="refreshing" @on-refresh="onRefresh">
  <view v-for="item in list" :key="item">{{ item }}</view>
</see-pull-refresh>
```

### 自定义文案与成功态

```html:line-numbers {}
<see-pull-refresh
  v-model:refreshing="refreshing"
  pulling-text="用力拉"
  loosing-text="松手刷新"
  loading-text="刷新中"
  success-text="刷新成功"
  @on-refresh="onRefresh"
/>
```

### 在 scroll-view 中使用

将滚动位置传给 `scroll-top`，仅在顶部时允许下拉：

```html:line-numbers {}
<scroll-view scroll-y style="height: 100vh" @scroll="onScroll">
  <see-pull-refresh
    v-model:refreshing="refreshing"
    :scroll-top="scrollTop"
    @on-refresh="onRefresh"
  >
    <!-- content -->
  </see-pull-refresh>
</scroll-view>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| refreshing | 是否刷新中（支持 `v-model:refreshing`） | `boolean` | `false` |
| is-disabled | 是否禁用 | `boolean` | `false` |
| pulling-text | 下拉过程提示；为空时使用固定中文「下拉即可刷新」 | `string` | `''` |
| loosing-text | 释放即可刷新提示；为空时使用固定中文「释放即可刷新」 | `string` | `''` |
| loading-text | 加载中提示；为空时使用固定中文「加载中...」 | `string` | `''` |
| success-text | 成功提示（空则跳过成功态） | `string` | `''` |
| success-duration | 成功提示展示时长（ms） | `number` | `500` |
| pull-distance | 触发刷新的下拉距离（px） | `number` | `50` |
| head-height | 头部高度（px） | `number` | `50` |
| damping | 下拉阻尼系数。实际使用时限制在 0.05 到 1 之间 | `number` | `0.5` |
| scroll-top | 外部滚动位置（px）；>0 时禁止下拉 | `number` | - |

### Events

| 事件名 | 说明 | 回调参数 |
|------|------|--------|
| on-refresh | 触发刷新 | - |
| on-change | 状态变化 | `{ status, distance }` |
| on-update:refreshing | 刷新状态同步 | `(value: boolean)` |

### Methods

| 方法名 | 说明 | 参数 |
|------|------|--------|
| finish | 结束刷新；若配置了 success-text 可先展示成功态 | `showSuccess?: boolean` |

### Slots

| 名称 | 说明 | 作用域 |
|------|------|--------|
| default | 内容区 | - |
| pulling | 下拉中 | `{ distance }` |
| loosing | 可释放 | `{ distance }` |
| loading | 加载中 | - |
| success | 成功态 | - |
