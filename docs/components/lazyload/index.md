---
layout: doc
outline: deep
title: Lazyload 懒加载
titleTemplate: SeeYouUI - Lazyload 懒加载
description: SeeYouUI seeLazyload 懒加载
iframeSrc: /pages/seeLazyload/index
---

# Lazyload 懒加载

通用懒加载容器：进入视口后再渲染默认插槽，支持预加载边距、占位高度、离开卸载与强制显示。与 Image 的 `lazyLoad` 不同，本组件可包裹任意内容。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     -      |  OK  |   OK   |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-lazyload height="120">
  <template #placeholder>
    <view>占位中…</view>
  </template>
  <see-image src="https://example.com/a.jpg" />
</see-lazyload>
```

### 预加载边距

```html:line-numbers {}
<see-lazyload :offset="100">
  <view>重型内容</view>
</see-lazyload>
```

### 离开视口卸载

```html:line-numbers {}
<see-lazyload :unload="true" height="160">
  <view>可卸载区块</view>
</see-lazyload>
```

### 禁用懒加载

```html:line-numbers {}
<see-lazyload :disabled="true">
  <view>立即渲染</view>
</see-lazyload>
```

无法创建交叉观察器（平台不支持或创建失败）时，会直接渲染内容并触发 `on-load`，不会一直停留在占位状态。

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| disabled | 禁用懒加载，立即渲染 | boolean | false |
| offset | 预加载边距（px）。字符串会按 parseFloat 解析；无法转成有限数字时按 0 处理 | number / string | 0 |
| height | 占位高度。数字会拼上 `px`；字符串原样使用。内容显示后不再应用该高度 | number / string | empty |
| unload | 离开视口后卸载内容 | boolean | false |
| custom-class | 自定义根 class | string | empty |
| aria-label | 无障碍标签 | string | empty |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| on-load | 进入视口并渲染内容 | — |
| on-unload | unload 模式下离开视口 | — |

### Slots

| 名称 | 说明 |
|------|------|
| default | 可见后渲染的内容 |
| placeholder | 未加载时的占位 |

### Methods

| 方法名 | 说明 |
|--------|------|
| check | 重新检测可见性 |
| show | 强制渲染内容 |

## 无障碍

根节点 `role=presentation`；未加载时 `aria-busy=true`。
