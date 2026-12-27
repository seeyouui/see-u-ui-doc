---
layout: doc
title: Drag 拖拽
description: SeeYouUI seeDrag 拖拽
iframeSrc: /pages/seeDrag/index
---

# Drag 拖拽

通用拖拽容器：限制轴向、边界内移动、松手吸边与受控 offset。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     -      |  OK  |   OK   |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-drag>
  <view class="box">拖我</view>
</see-drag>
```

### 仅横向 + 吸边

```html:line-numbers {}
<see-drag direction="x" :is-attract="true">
  <view class="box">X</view>
</see-drag>
```

### 边界限制

```html:line-numbers {}
<see-drag :boundary="{ top: 80, left: 16, right: 16, bottom: 80 }">
  <view class="box">Bound</view>
</see-drag>
```

### 保存吸边后的位置

用 `ref({ x: 24, y: 120 })` 初始化 `offset`。拖动时绑定值跟随移动。松手吸边后，组件先更新 `offset`，再把同一组像素坐标 `{ x, y }` 传给 `save`。

```html:line-numbers {}
<see-drag v-model:offset="offset" :is-attract="true" @on-drag-end="save">
  <view class="box">拖我</view>
</see-drag>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| direction | 拖拽轴向 | x / y / both / lock | both |
| is-attract | 松手水平吸边。为 `true` 时，拖拽结束后按元素中心判断左右：中心在屏幕左半边时贴到 `boundary.left`，否则贴到距右边 `boundary.right` 的位置。吸边不看 `direction`，`direction` 为 `y` 时松手仍会左右吸边。`direction` 为 `lock` 或组件禁用时不能拖拽，因此不会触发吸边 | boolean | false |
| boundary | 屏幕边缘内边距 | DragBoundary | `{ top: 0, left: 0, right: 0, bottom: 0 }` |
| offset | 受控偏移（v-model:offset） | DragOffset | - |
| left | 初始 left | number | 24 |
| top | 初始 top | number | 120 |
| width | 用于边界计算的宽 | number | 48 |
| height | 用于边界计算的高 | number | 48 |
| z-index | 层级 | number | 90 |
| is-disabled | 禁用 | boolean | false |
| aria-label | 无障碍标签 | string | 可拖拽区域 |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:offset | 偏移同步 | DragOffset |
| on-drag-start | 开始拖拽 | DragOffset |
| on-drag | 拖拽中 | DragOffset |
| on-drag-end | 结束（含吸边） | DragOffset |
| on-click | 点击（未发生拖移） | - |

### Slots

| 名称 | 说明 |
|------|------|
| default | 被拖拽内容 |

## 无障碍

`role=button`，`aria-disabled` 反映禁用态。

## 键盘操作

根节点 `role="button"` 的 `tabindex` 在未禁用时为 `0`，禁用时为 `-1`，不进入 Tab 顺序。H5 下聚焦后按 Enter 或空格会触发 `on-click`，并清除拖拽后的点击锁定。触点相对起点在任一方向的位移超过 3 px 时，组件会忽略紧跟拖拽的一次 tap。刚好 3 px 仍可点击。
