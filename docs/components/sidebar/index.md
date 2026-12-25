---
layout: doc
outline: deep
title: Sidebar 侧边导航
titleTemplate: SeeYouUI - Sidebar 侧边导航
description: SeeYouUI 组件库 SeeSidebar 侧边导航组件
iframeSrc: /pages/seeSidebar/index
---

# Sidebar 侧边导航

> 垂直侧边导航，用于分类切换。支持徽标/红点、禁用项、选中指示条与自定义宽度/颜色。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-sidebar v-model="active" :items="[
  { title: '分类一' },
  { title: '分类二' },
  { title: '分类三' }
]" />
```

### 徽标与禁用

```html:line-numbers {}
<see-sidebar v-model="active" :items="[
  { title: '热门', name: 'hot', badge: 5 },
  { title: '新品', name: 'new', dot: true },
  { title: '下架', name: 'off', isDisabled: true }
]" />
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 | 可选值 |
|------|------|------|--------|--------|
| model-value / v-model | 当前选中（name 或索引） | `string \| number` | `0` | - |
| items | 选项列表 | `SidebarItem[]` | `[]` | - |
| width | 宽度 | `string` | `'180rpx'` | - |
| active-color | 选中色 | `string` | - | - |
| inactive-color | 未选中色 | `string` | - | - |
| bg-color | 背景色 | `string` | - | - |
| show-indicator | 是否显示选中指示条 | `boolean` | `true` | - |

### SidebarItem

| 字段 | 说明 | 类型 |
|------|------|------|
| title | 标题 | `string` |
| name | 唯一标识（缺省用索引） | `string \| number` |
| is-disabled | 是否禁用 | `boolean` |
| badge | 徽标 | `string \| number` |
| dot | 红点 | `boolean` |

### Events

| 事件名 | 说明 | 回调参数 |
|------|------|--------|
| update:modelValue | `v-model` 更新。点击未选中且未禁用的选项时触发，参数为该项的 `name`，没有 `name` 时为索引 | `(value: string \| number)` |
| on-change | 选中变化 | `(value, index, item)` |
| on-click | 点击选项 | `(value, index, item)` |
