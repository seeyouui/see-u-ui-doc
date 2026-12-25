---
layout: doc
outline: deep
title: Transition 过渡动画
titleTemplate: SeeYouUI - Transition 过渡动画
description: SeeYouUI SeeTransition
iframeSrc: /pages/seeTransition/index
---

# Transition 过渡动画

> 声明式进入/离开过渡，内置 fade / slide / zoom 等动画，适合包裹任意内容做显隐动效。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     OK     |  OK  |   OK   |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-transition :show="show" name="fade">
  <view>内容</view>
</see-transition>
```

### 上滑进入

```html:line-numbers {}
<see-transition v-model:show="show" name="slide-up" :duration="280">
  <view class="card">面板</view>
</see-transition>
```

### 分别设置进入/离开时长

```html:line-numbers {}
<see-transition :show="show" name="zoom" :duration="{ enter: 200, leave: 150 }" />
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| show | 是否展示（`v-model:show`） | boolean | `false` |
| name | 动画类型 | TransitionName | `'fade'` |
| duration | 时长 ms 或 `{ enter, leave }`。数字小于 0 时按 0 处理；对象中缺少 `enter` 或 `leave` 时该项按 300 处理，小于 0 时按 0 处理 | number / object | `300` |
| is-appear | 初次显示播放进入动画 | boolean | `false` |
| custom-class | 自定义 class | string | empty |
| is-destroy-on-hide | 隐藏后销毁插槽 | boolean | `true` |

`TransitionName`: `fade` / `fade-up` / `fade-down` / `fade-left` / `fade-right` / `slide-up` / `slide-down` / `slide-left` / `slide-right` / `zoom` / `zoom-fade`

### Events

| 事件名 | 说明 |
|------|------|
| update:show | 同步 show |
| on-before-enter | 进入前 |
| on-after-enter | 进入后 |
| on-before-leave | 离开前 |
| on-after-leave | 离开后 |

### Methods

| 方法名 | 说明 |
|------|------|
| enter | 手动播放进入动画 |
| leave | 手动播放离开动画 |

### Slots

| 名称 | 说明 |
|------|------|
| default | 过渡内容 |
