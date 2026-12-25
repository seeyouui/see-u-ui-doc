---
layout: doc
outline: deep
title: Pagination 分页器
titleTemplate: SeeYouUI - Pagination 分页器
description: SeeYouUI 组件库 seePagination 分页器组件
iframeSrc: /pages/seePagination/index
---

# Pagination 分页器

分页导航组件。支持三种模式：button（按钮+页码）、simple（上/下页+文字）、number（完整页码+省略号）。

## 基础用法

```vue
<template>
  <see-pagination v-model="page" :total="200" :page-size="10" />
</template>

<script setup>
import { ref } from 'vue'
const page = ref(1)
</script>
```

## Button 模式

```vue
<template>
  <see-pagination v-model="page" :total="100" mode="button" />
</template>
```

## Simple 模式

```vue
<template>
  <see-pagination v-model="page" :total="100" mode="simple" />
</template>
```


## 每页条数

开启 `is-show-size-changer` 后展示可选每页条数，点击后通过 `onChange(page, pageSize)` 回传：

```vue
<template>
  <see-pagination
    v-model="page"
    :total="200"
    :page-size="pageSize"
    :is-show-size-changer="true"
    :page-size-options="[10, 20, 50]"
    @on-change="(p, s) => { page = p; pageSize = s }"
  />
</template>
```

## 禁用与限制可见页码

```vue
<template>
  <see-pagination v-model="page" :total="500" :page-size="10" :max-pages="5" />
  <see-pagination v-model="page" :total="100" :is-disabled="true" />
</template>
```

## 键盘与页码规则

- 上一页、下一页、页码和每页条数选项具有按钮语义。禁用的控件和省略号不进入 Tab 顺序，当前页会标记为 `aria-current="page"`。
- 仅 H5：按 Enter 或空格会激活上一页、下一页、页码或每页条数选项，并阻止空格的默认滚动。长按产生的重复 keydown 不会再次激活。
- 禁用时点击页码不会切换。点击当前页不会重复触发事件；如果绑定的页码越界，点击收敛后的当前页会把值修正回有效范围。
- 上一页和下一页会从越界页码回到有效范围。
- 组件卸载后的点击和键盘操作不会再生效。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| modelValue | number | `1` | 当前页码。会先向下取整并限制在 1 到总页数之间；0、负数或无法转成有限数字（如 NaN）时按第 1 页处理。数字字符串会先转成数字 |
| total | number | `0` | 总条数。总页数按 `ceil(total / pageSize)` 计算，至少为 1；`total` 为 0 时仍显示 1 页。负数、NaN 或非数字按 0 处理。数字字符串会先转成数字 |
| pageSize | number | `10` | 每页条数。为 0、负数或 NaN 时回退为默认值 10。通过条数选择器切换时，按当前页第一条的序号重新计算页码，使该条仍在新页内，并限制在 1 到新的总页数之间 |
| mode | `'button' \| 'simple' \| 'number'` | `'number'` | 显示模式。未知值按 `number` 模式渲染 |
| maxPages | number | `7` | 最多显示页码数。会向下取整；小于 1、NaN 或非数字时回退为默认值 7 |
| isShowTotal | boolean | `false` | 是否显示总数 |
| isShowSizeChanger | boolean | `false` | 是否显示每页条数选择器 |
| pageSizeOptions | number[] | `[10, 20, 50, 100]` | 每页条数选项。不是数组时不渲染选项；小于 1 或无法转成有限数字的选项会被忽略 |
| prevText | string | `'‹'` | 上一页文字 |
| nextText | string | `'›'` | 下一页文字 |
| isDisabled | boolean | `false` | 是否禁用 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| onChange | page, pageSize | 页码或每页条数变更。回传的 pageSize 是规范化后的每页条数 |
| update:modelValue | value | v-model 更新 |
