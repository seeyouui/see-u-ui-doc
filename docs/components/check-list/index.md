---
layout: doc
outline: deep
title: CheckList 可勾选列表
titleTemplate: SeeYouUI - CheckList 可勾选列表
description: SeeYouUI 组件库 seeCheckList 可勾选列表组件
iframeSrc: /pages/seeCheckList/index
---

# CheckList 可勾选列表

基于 [Cell](/components/cell/) + [CellGroup](/components/cell-group/) 的可勾选列表：单选/多选、最大数量、禁用项与 inset 圆角分组。

## 多选

```vue
<template>
  <see-check-list v-model="checked" title="水果" :options="options" />
</template>
```

## 单选 + inset

```vue
<template>
  <see-check-list v-model="city" :multiple="false" is-inset title="城市" :options="cities" />
</template>
```

## 最多选 N 项

```vue
<template>
  <see-check-list v-model="checked" :max="2" :options="options" />
</template>
```

## 键盘、禁用与无效值

- 选项可以获得焦点，采用 roving tabindex：只有第一个选中且可用的选项（没有时为第一个可用选项）的 `tabindex` 为 `0`，其余为 `-1`。禁用选项的 `tabindex` 为 `-1`。
- 在 H5 上，向下键或向右键将焦点移到下一个可用项，向上键或向左键移到上一个可用项，首尾循环。Home 和 End 分别移到首个和末个可用项。这些按键都保留当前选择。
- 在 H5 上，按 Enter 或空格键可选中当前项。多选时再次按键可取消选中。空格键会阻止页面滚动，长按不会重复触发。
- `isDisabled` 或 `isReadonly` 为 `true`，或父级 Form 处于禁用 / 只读状态时，点击或按键不会改变选中值，所有选项移出 Tab 顺序。
- `options` 不是数组时不渲染选项。为 `null` 或非对象的选项会被忽略。
- 单选时 `modelValue` 如果是数组，只把第一个值显示为选中。多选时 `modelValue` 如果是标量，视为选中这一项。
- `max` 为小数时向下取整；不是有限数或不大于 0 时不限制。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| modelValue | Array / string / number | — | 选中值（支持 v-model） |
| options | CheckListOption[] | [] | 选项 |
| multiple | boolean | true | 是否多选 |
| max | number | 0 | 多选上限（0 不限制） |
| isInset | boolean | false | 圆角卡片分组 |
| title | string | '' | 分组标题 |
| checkedColor | string | var(--see-primary) | 选中勾颜色 |
| isDisabled | boolean | false | 是否禁用，父级 Form 禁用时同样生效 |
| isReadonly | boolean | false | 是否只读，父级 Form 只读时同样生效 |
| ariaLabel | string | '' | 无障碍标签 |

### CheckListOption

| 字段 | 类型 | 说明 |
|------|------|------|
| value | string / number | 选项值 |
| title | string | 标题 |
| label | string | 描述 |
| isDisabled | boolean | 禁用 |

## Events

| 事件 | 说明 | 回调参数 |
|------|------|------|
| update:modelValue | v-model | `(value: Array<string \| number> \| string \| number \| undefined)` |
| onChange | 选中变化，参数 (value, option) | `(value: Array<string \| number> \| string \| number \| undefined, option: CheckListOption)` |
| onDisabledClick | 点击禁用项。列表自身或父级 Form 处于禁用或只读时不触发 | `(option: CheckListOption)` |

## 无障碍

根节点 role="listbox"，aria-multiselectable 随 multiple 变化；选项为 role="option"。
