---
layout: doc
outline: deep
title: FloatingPanel 浮动面板
titleTemplate: SeeYouUI - FloatingPanel 浮动面板
description: SeeYouUI 组件库 SeeFloatingPanel 浮动面板
iframeSrc: /pages/seeFloatingPanel/index
---

# FloatingPanel 浮动面板

> 固定在页面底部的可拖拽浮动面板，支持多锚点吸附、内容区拖拽开关与安全区，适合地图详情、商品导购等附加信息场景。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 代码示例

```html:line-numbers {}
<see-floating-panel>
  <view>面板内容</view>
</see-floating-panel>
```

```html:line-numbers {}
<see-floating-panel v-model:height="height" :anchors="[100, 320, 560]">
  <view>高度 {{ height }}</view>
</see-floating-panel>
```

```html:line-numbers {}
<see-floating-panel :is-content-draggable="false">
  <view>内容不可拖</view>
</see-floating-panel>
```

## 键盘操作

头部拖动条带有 `tabindex="0"`，可通过 Tab 聚焦。H5 下聚焦后，ArrowUp / ArrowRight 跳到更高的下一个锚点，ArrowDown / ArrowLeft 跳到更低的下一个锚点，Home 跳到第一个锚点，End 跳到最后一个锚点。

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| height | 当前高度（px），支持 v-model:height | number | 0（落到首锚点） |
| anchors | 锚点高度列表（px）。每一项会转成数字，无法转成数字或为 0 时按 0 处理，负数按 0 处理，然后从小到大排序。未传或为空数组时使用默认锚点 | number[] | [100, windowHeight*0.6] |
| duration | 过渡时长（秒） | number | 0.3 |
| is-content-draggable | 内容区是否可拖 | boolean | true |
| is-lock-scroll | 非拖拽时锁定背景滚动 | boolean | false |
| is-safe-area | 底部安全区 | boolean | true |
| z-index | 层级 | number | 999 |
| custom-class | 自定义 class | string | '' |
| aria-label | 根节点无障碍标签；为空时使用「浮动面板」 | string | '' |
| aria-header-label | 拖动手柄无障碍标签；为空时使用「拖动调整高度」 | string | '' |

### Events

| 事件名 | 说明 |
|------|------|
| update:height | 高度同步 |
| on-height-change | 拖拽结束且高度变化，参数 `{ height }` |

### Methods

| 方法名 | 说明 |
|------|------|
| snapTo | 跳到锚点索引或高度。参数是整数、在锚点索引范围内，并且不等于任何一个锚点高度时，按索引处理；否则按高度处理。因此当某个锚点高度本身等于一个有效索引时，该数值会按高度处理 |

### Slots

| 名称 | 说明 |
|------|------|
| default | 面板内容 |
| header | 自定义头部（默认拖拽条） |

## 主题

阴影使用 `--see-floating-panel-shadow`（暗色主题下会加深）。
