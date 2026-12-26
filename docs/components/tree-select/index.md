---
layout: doc
outline: deep
title: TreeSelect 分类选择
titleTemplate: SeeYouUI - TreeSelect 分类选择
description: SeeYouUI 组件库 SeeTreeSelect 分类选择组件
iframeSrc: /pages/seeTreeSelect/index
---

# TreeSelect 分类选择

> 左侧导航 + 右侧选项的分类选择器，支持单选/多选、徽标与禁用，适合电商类目筛选。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-tree-select v-model="activeId" v-model:main-active-index="mainIndex" :items="items" />
```

```ts:line-numbers {}
const activeId = ref(1)
const mainIndex = ref(0)
const items = [
  {
    title: '浙江',
    children: [
      { id: 1, title: '杭州' },
      { id: 2, title: '温州' }
    ]
  },
  {
    title: '江苏',
    children: [{ id: 5, title: '南京' }]
  }
]
```

### 多选

用 `v-model:main-active-index` 绑定左侧分类索引，用 `v-model` 绑定右侧选中的 ID 数组。切换分类时会保留已选项。

```html:line-numbers {}
<template>
  <see-tree-select v-model="activeIds" v-model:main-active-index="mainIndex" :items="items" is-multiple :max="2" />
  <text>已选 {{ activeIds.length }} / 2</text>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const mainIndex = ref(0)
const activeIds = ref<Array<string | number>>(['1'])
const items = [
  {
    title: '浙江',
    children: [
      { id: 1, title: '杭州' },
      { id: 2, title: '温州', isDisabled: true },
      { id: '01', title: '宁波' }
    ]
  },
  { title: '江苏', children: [{ id: 5, title: '南京' }] }
]
</script>
```

初始值 `'1'` 对应杭州，温州已禁用。切换到江苏并选中南京后，`activeIds` 为 `['1', 5]`。要再选宁波，先取消一个已选城市。

- 建议所有分类下的选项 ID 保持唯一。组件按 ID 的字符串形式匹配，`1` 和 `'1'` 等价，`'01'` 是另一个 ID。新增时保留原始类型，取消时移除数组中所有匹配值。
- `max` 按数组长度计数。达到上限后尝试新增选项，只触发 `on-click-item`，第二个参数是原数组。

## 键盘与选中规则

- 右侧选项区域是 `listbox`，多选时 `aria-multiselectable` 为 `true`。按 Tab 进入当前分类中首个已选且可用的选项。若没有这样的选项，则进入首个可用项。全部禁用时跳过列表。
- 在 H5 上，方向键在可用项之间循环移动焦点，Home 和 End 分别移到首个和末个可用项。这些操作都保留当前选择。
- 在 H5 上，按 Enter 或空格键可选中当前项，多选时再次按键可取消选中。空格键会阻止页面滚动，长按不会重复触发。
- 组件卸载后的点击和键盘操作不会再生效。

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| model-value / v-model | 单选绑定一个 ID，多选绑定 ID 数组。单选时传入数组只取第一项 | `string \| number \| Array<string \| number>` | - |
| main-active-index / v-model:main-active-index | 左侧导航激活索引。右侧内容按该索引限制在 0 到最后一项之间显示；items 为空时按 0 处理。超出范围时不会自动改写绑定值。`NaN` 或非有限值按 0 处理，小数向下取整 | `number` | `0` |
| items | 分类数据。`null` 或非数组时不渲染导航和选项。`null` 或非对象的分类显示为禁用占位，后续索引保持不变。`children` 不是数组时按空列表处理，`null` 或非对象的选项不显示 | `TreeSelectItem[]` | `[]` |
| is-multiple | 是否多选 | `boolean` | `false` |
| max | 多选上限（0 不限制） | `number` | `0` |
| height | 高度 | `string` | `'600rpx'` |
| sidebar-width | 左侧宽度 | `string` | `'180rpx'` |
| active-color | 选中色 | `string` | `''` |

### TreeSelectItem

| 字段 | 说明 | 类型 |
|------|------|------|
| title | 导航文案 | `string` |
| children | 右侧选项 | `TreeSelectChild[]` |
| isDisabled | 禁用左侧导航项 | `boolean` |
| badge / dot | 徽标 / 红点 | `string \| number` / `boolean` |

### TreeSelectChild

| 字段 | 说明 | 类型 |
|------|------|------|
| id | 唯一 id | `string \| number` |
| title | 文案 | `string` |
| isDisabled | 禁用右侧选项 | `boolean` |

### Events

| 事件名 | 说明 | 回调参数 |
|------|------|--------|
| update:modelValue | `v-model` 更新。多选时参数为选中 id 数组，单选时参数为该项 `id` | `(value: string \| number \| Array<string \| number>)` |
| update:mainActiveIndex | `v-model:main-active-index` 更新。左侧导航切换时触发 | `(index: number)` |
| on-click-nav | 点击导航 | `(index, item)` |
| on-click-item | 第二个参数始终是数组，单选时仅包含选中项的 ID | `(child, activeIds)` |
| on-change | 单选时传入一个 ID，多选时传入已选 ID 数组 | `(value)` |
