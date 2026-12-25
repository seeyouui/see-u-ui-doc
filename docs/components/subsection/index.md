---
layout: doc
outline: deep
title: Subsection 分段器
titleTemplate: SeeYouUI - Subsection 分段器
description: SeeYouUI 组件库 seeSubsection 分段器组件
iframeSrc: /pages/seeSubsection/index
---

# Subsection 分段器

比 Tabs 更轻量的纯切换控件，无内容区。支持三种样式：default（底部高亮条）、button（填充背景）、pill（胶囊滑块）。

## 基础用法

```vue
<template>
  <see-subsection v-model="active" :options="options" />
</template>

<script setup>
import { ref } from 'vue'
const active = ref('one')
const options = [
  { label: '选项一', value: 'one' },
  { label: '选项二', value: 'two' },
  { label: '选项三', value: 'three' }
]
</script>
```

## Button 样式

```vue
<template>
  <see-subsection v-model="active" :options="options" type="button" />
</template>
```

## Pill 样式

```vue
<template>
  <see-subsection v-model="active" :options="options" type="pill" />
</template>
```

## SubsectionOption

| 属性 | 类型 | 说明 |
|------|------|------|
| label | string | 显示文字 |
| value | string \| number | 选项值 |
| isDisabled | boolean | 是否禁用 |

## 键盘与无障碍

- 根节点为 `tablist`，每个可见选项为 `tab`，并带有 `aria-selected` 与 `aria-disabled`。
- 使用漫游 tabindex：选中且可用的选项进入 Tab 顺序；选中项不可用时，改为第一个可用选项。禁用的选项和整体禁用时的选项不进入 Tab 顺序。
- 仅 H5：按 Enter 或空格会选中当前选项，并阻止空格的默认滚动。长按产生的重复 keydown 不会再次激活。
- 仅 H5：方向键会在可用选项之间移动并选中，跳过禁用项，到达末尾后循环。`Home` 选中第一个可用选项，`End` 选中最后一个可用选项。移动后焦点会落到目标选项。
- 点击或键盘选中当前已选中的值时，不会重复触发事件。
- 组件卸载后的点击和键盘操作不会再生效。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| modelValue | string \| number | `''` | 当前选中的值 |
| options | SubsectionOption[] | `[]` | 选项列表。不是数组（如 null）时按空列表处理；为 null 或非对象的选项会隐藏，并保留原来的索引。pill 滑块按可见选项等分，隐藏项不计入 |
| type | `'default' \| 'button' \| 'pill'` | `'default'` | 样式类型 |
| size | `'small' \| 'default' \| 'large'` | `'default'` | 尺寸 |
| activeColor | string | `''` | 选中时背景色 |
| isDisabled | boolean | `false` | 是否全部禁用 |
| isFullWidth | boolean | `false` | 是否占满整行宽度 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| onChange | value, option | 选项切换 |
| update:modelValue | value | v-model 更新 |
