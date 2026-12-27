---
layout: doc
title: FloatingBubble 浮动气泡
description: SeeYouUI SeeFloatingBubble
iframeSrc: /pages/seeFloatingBubble/index
---

# FloatingBubble 浮动气泡

> 可拖拽浮动气泡：轴向限制、松手吸边、受控 offset，适合客服/活动入口。与 Fab 相比更偏自由拖拽与受控位置。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     OK     |  OK  |   OK   |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-floating-bubble icon="💬" @on-click="onOpen" />
```

### 仅纵向拖拽并吸顶/底

```html:line-numbers {}
<see-floating-bubble axis="y" magnetic="y" icon="☎" />
```

### 锁定位置

```html:line-numbers {}
<see-floating-bubble axis="lock" icon="★" />
```

### 受控偏移

```html:line-numbers {}
<see-floating-bubble v-model:offset="offset" @on-offset-change="onChange" />
```

### 吸边后保存位置

用 `ref({ x: 24, y: 120 })` 初始化 `offset`。绑定值会随拖动更新。要在松手时只保存一次，可监听 `on-offset-change`，此时 `save` 收到气泡贴到左边或右边后的像素坐标 `{ x, y }`。

```html:line-numbers {}
<see-floating-bubble v-model:offset="offset" magnetic="x" @on-offset-change="save" />
```

## 键盘操作

根节点 `role="button"` 的 `tabindex` 在未禁用时为 `0`，禁用时为 `-1`，不进入 Tab 顺序。H5 下聚焦后按 Enter 或空格会触发 `on-click`，并清除拖拽后的点击锁定。触点相对起点在任一方向的位移超过 3 px 时，组件会忽略紧跟拖拽的一次 tap。刚好 3 px 仍可点击。

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| offset | 气泡偏移，支持 v-model:offset | FloatingBubbleOffset | - |
| axis | 拖拽轴向；lock 不可拖 | both / x / y / lock | both |
| magnetic | 松手吸边；空字符串不吸边；true 等价 x | empty / x / y / boolean | x |
| gap | 边缘间距（px）。传数字时水平和垂直方向都使用该值；传对象时分别使用 `x` 和 `y`，缺少的一边按 24 处理 | number / FloatingBubbleGap | 24 |
| icon | 图标 | string | speech emoji |
| size | 直径（rpx） | number | 96 |
| z-index | 层级 | number | 999 |
| bg-color | 背景色 | string | primary token |
| color | 前景色 | string | dark-text token |
| is-disabled | 禁用 | boolean | false |
| aria-label | 无障碍；为空时使用「浮动气泡」 | string | '' |
| right / bottom / left / top | 初始贴边距离（px） | number | right/bottom 24 |

### Events

| 事件名 | 说明 | 回调参数 |
|------|------|--------|
| on-click | 点击（拖拽移动后不触发） | - |
| update:offset | 偏移变化 | offset |
| on-offset-change | 拖拽结束（含吸边） | offset |

### Slots

| 名称 | 说明 |
|------|------|
| default | 自定义气泡内容 |

## 主题

阴影使用 `--see-floating-bubble-shadow`（暗色主题下会加深，保证浮层可见）。
