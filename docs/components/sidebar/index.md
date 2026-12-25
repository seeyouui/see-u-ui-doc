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

## 键盘与选中规则

- 使用 roving tabindex：只有已选中且可用的选项可聚焦；选中项不存在或已禁用时，第一个可用选项可聚焦。其余选项（包括禁用项）`tabindex` 为 `-1`。
- 仅 H5：按 Enter 或空格会激活当前选项，并阻止默认行为。长按产生的重复 keydown 不会再次激活。
- 仅 H5：方向键在可用选项之间移动并激活，跳过禁用项，并在首尾循环。Home 跳到第一个可用选项，End 跳到最后一个可用选项。焦点会移到到达的选项。
- 选中项优先匹配 `name` 与 `modelValue` 相同的选项。没有任何 `name` 匹配时，才在 `modelValue` 为范围内的整数时把它当作索引。因此某个选项的 `name` 等于另一个选项的索引时，不会同时出现两个选中项。
- `items` 为 `null` 或不是数组时按空列表处理。`null` 或非对象的选项会被隐藏，但后续选项仍保留原来的索引。
- 组件卸载后的点击和键盘操作不会再生效。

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
