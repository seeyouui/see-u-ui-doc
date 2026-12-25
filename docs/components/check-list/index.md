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

- `isDisabled` 为 `true`，或父级 Form 禁用时，列表禁用。`isReadonly` 为 `true`，或父级 Form 只读时，列表只读。禁用或只读时点击选项不会改变选中值，也不会触发 `onDisabledClick`。禁用时根节点增加降低透明度的样式。
- 可聚焦的是第一个已选中且未禁用的选项；没有这样的选项时，是第一个未禁用的选项。禁用选项，以及列表禁用或只读时的所有选项，`tabindex` 为 `-1`。
- 仅 H5：在可用选项上按 Enter 或空格会选择或取消选择该项，并阻止空格滚动页面。长按产生的重复 keydown 不会再次触发。方向键、Home 和 End 只在未禁用选项之间移动焦点，不改变选中项。方向键会循环。
- `options` 不是数组时按空列表处理。为 `null` 或非对象的选项会被忽略。
- 单选时，`modelValue` 如果是数组，只把第一个字符串或数字显示为选中。多选时，`modelValue` 如果是字符串或数字，视为选中这一项。其他非字符串、非数字的值按未选中处理。数组中的非字符串、非数字项会被忽略。
- `max` 不是有限数或不大于 0 时不限制多选数量。小数会向下取整。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| modelValue | Array / string / number | — | 选中值（支持 v-model） |
| options | CheckListOption[] | [] | 选项 |
| multiple | boolean | true | 是否多选 |
| max | number | 0 | 多选上限（0 不限制）。不是有限数或不大于 0 时不限制；小数向下取整 |
| isInset | boolean | false | 圆角卡片分组 |
| title | string | '' | 分组标题 |
| checkedColor | string | var(--see-primary) | 选中勾颜色 |
| isDisabled | boolean | false | 是否禁用；父级 Form 禁用时同样生效 |
| isReadonly | boolean | false | 是否只读；父级 Form 只读时同样生效 |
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
| onDisabledClick | 点击禁用项 | `(option: CheckListOption)` |

## 无障碍

根节点 role="listbox"，aria-multiselectable 随 multiple 变化；选项为 role="option"。
