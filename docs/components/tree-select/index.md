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

```html:line-numbers {}
<see-tree-select v-model="activeIds" :items="items" :is-multiple="true" :max="3" />
```

## 键盘与选中规则

- 右侧选项区域是 `listbox`，多选时带有 `aria-multiselectable`。只有当前选中且可用的选项，或没有选中项时的第一个可用选项，进入 Tab 顺序；禁用选项不进入 Tab 顺序。
- 仅 H5：在选项上按 Enter 或空格会选中该项，并阻止空格的默认滚动。长按产生的重复 keydown 不会再次选中。
- 仅 H5：方向键、Home 和 End 在可用选项之间移动焦点，跳过禁用选项并循环，不会改变选中项。
- 组件卸载后的点击和键盘操作不会再生效。

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| model-value / v-model | 选中选项 id（多选为数组）。数字与数字字符串形式的 id 视为同一选项，例如 `1` 与 `'1'`，多选时取消选中也会按此匹配。单选时如果传入数组，只把第一个值显示为选中 | `string \| number \| Array<string \| number>` | - |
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
| is-disabled | 禁用 | `boolean` |
| badge / dot | 徽标 / 红点 | `string \| number` / `boolean` |

### TreeSelectChild

| 字段 | 说明 | 类型 |
|------|------|------|
| id | 唯一 id | `string \| number` |
| title | 文案 | `string` |
| is-disabled | 禁用 | `boolean` |

### Events

| 事件名 | 说明 | 回调参数 |
|------|------|--------|
| update:modelValue | `v-model` 更新。多选时参数为选中 id 数组，单选时参数为该项 `id` | `(value: string \| number \| Array<string \| number>)` |
| update:mainActiveIndex | `v-model:main-active-index` 更新。左侧导航切换时触发 | `(index: number)` |
| on-click-nav | 点击导航 | `(index, item)` |
| on-click-item | 点击选项 | `(child, activeIds)` |
| on-change | 选中变化 | `(value)` |
