---
layout: doc
title: Fab 悬浮按钮
description: SeeYouUI 组件库 SeeFab 悬浮按钮组件
iframeSrc: /pages/seeFab/index
---

# Fab 悬浮按钮

> 页面级悬浮操作按钮（Floating Action Button）。支持贴边位置、主题色、尺寸/形状、图标与文字、自定义插槽，适合新建、反馈等快捷入口。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-fab icon="+" @on-click="onAdd" />
```

### 带文字

```html:line-numbers {}
<see-fab icon="✎" text="反馈" type="success" />
```

### 贴边位置

```html:line-numbers {}
<see-fab position="left-bottom" icon="☎" type="info" />
<see-fab position="right-top" :top="24" :right="16" icon="+" />
```

### 尺寸与形状

```html:line-numbers {}
<see-fab size="small" shape="square" type="warning" icon="★" />
```


### 可拖拽吸边

```html:line-numbers {}
<see-fab icon="✥" type="info" :is-draggable="true" :is-magnet="true" @on-drag-end="onDragEnd" />
```

### 保存到四边的距离

横向拖动按钮后松手，按钮会吸附到左边或右边。吸边完成后，`save` 收到四个以像素为单位的距离 `{ left, top, right, bottom }`。

```html:line-numbers {}
<see-fab is-draggable drag-axis="x" :is-magnet="true" @on-drag-end="save" />
```

### 键盘与拖拽后的点击

根节点为 `role="button"`。未禁用时 `tabindex` 为 `0`，禁用时为 `-1`。仅在 H5 上，按下 Enter 或 Space 会触发 `onClick`；禁用时不触发。

触点相对起点在任一方向的位移超过 3 px 时，按钮会忽略紧跟拖拽的一次 tap。刚好 3 px 仍可点击。后续点击和 H5 键盘操作正常。

吸边只在 `is-magnet` 为 `true`，且 `drag-axis` 为 `both` 或 `x` 时发生。`drag-axis` 为 `y` 时，拖拽结束不会左右吸边。吸边按按钮中心判断：中心在屏幕左半边时贴到距左边 `magnet-gap` 的位置，否则贴到距右边 `magnet-gap` 的位置。

## API

### Props

| 参数 | 说明 | 类型 | 默认值 | 可选值 |
|------|------|------|--------|--------|
| position | 预设贴边位置 | `'right-bottom' \| 'left-bottom' \| 'right-top' \| 'left-top'` | `'right-bottom'` | - |
| right | 距右边距离（px） | `number` | - | - |
| bottom | 距底部距离（px） | `number` | - | - |
| left | 距左边距离（px） | `number` | - | - |
| top | 距顶部距离（px） | `number` | - | - |
| icon | 图标 | `string` | `'+'` | - |
| text | 文字（空则只显示图标） | `string` | `''` | - |
| type | 主题类型 | `'primary' \| 'success' \| 'warning' \| 'error' \| 'info'` | `'primary'` | - |
| size | 尺寸 | `'small' \| 'middle' \| 'large'` | `'middle'` | - |
| shape | 形状 | `'circle' \| 'square'` | `'circle'` | - |
| z-index | 层级 | `number` | `999` | - |
| is-disabled | 是否禁用 | `boolean` | `false` |
| is-draggable | 是否允许自由拖拽 | `boolean` | `false` |
| drag-axis | 拖拽轴向（`'x' \| 'y' \| 'both'`） | `FabDragAxis` | `'both'` |
| is-magnet | 拖拽结束后是否自动吸边 | `boolean` | `true` |
| magnet-gap | 吸边时距屏幕边缘间距（px） | `number` | `16` | - |
| bg-color | 自定义背景色 | `string` | - | - |
| color | 自定义前景色 | `string` | - | - |
| aria-label | 无障碍标签；为空时使用 text，text 也为空时为「悬浮按钮」 | `string` | `''` | - |
| is-custom | 是否纯插槽 | `boolean` | `false` | - |

### Events

| 事件名 | 说明 | 回调参数 |
|------|------|--------|
| on-click | 点击 | - |
| on-drag-end | 拖拽结束（含吸边后坐标） | `offset: { left, top, right, bottom }` |

### Slots

| 名称 | 说明 |
|------|------|
| default | 自定义内容（`is-custom` 或存在默认插槽时使用） |
