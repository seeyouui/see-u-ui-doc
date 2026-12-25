---
layout: doc
outline: deep
title: SortButton 排序按钮
titleTemplate: SeeYouUI - SortButton 排序按钮
description: SeeYouUI seeSortButton 排序按钮
iframeSrc: /pages/seeSortButton/index
---

# SortButton 排序按钮

列表/工具栏排序按钮：在升序、降序与未排序间循环切换。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     OK     |  OK  |   OK   |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-sort-button v-model="order" title="价格" @on-change="onChange" />
```

### 不允许重置

```html:line-numbers {}
<see-sort-button v-model="order" title="销量" :is-allow-reset="false" />
```

## 键盘与无效值

- 按钮可通过 Tab 聚焦。禁用时 `tabindex` 为 `-1`，不进入 Tab 顺序。
- 仅 H5：按 Enter 或空格会按点击同样的顺序切换排序，并阻止空格滚动页面。长按产生的重复 keydown 不会再次触发。禁用时键盘操作不会切换排序。
- `modelValue` 不是 `''`、`asc` 或 `desc` 时按未排序处理：不显示激活色，`aria-sort` 为 `none`。下一次点击或键盘激活会切换到升序。

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| modelValue | 当前排序（v-model） | empty / asc / desc | empty |
| title | 文案 | string | empty |
| is-allow-reset | 是否允许回到未排序 | boolean | true |
| is-disabled | 禁用 | boolean | false |
| active-color | 激活色 | string | primary |
| color | 默认色 | string | main-color |
| aria-label | 无障碍标签 | string | empty |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 排序变化 | (value) |
| on-change | 排序变化 | (value) |
| on-click | 点击 | - |

### Slots

| 插槽名 | 说明 |
|--------|------|
| default | 自定义按钮文字；不传时显示 title |

## 无障碍

role=button，aria-sort 随状态为 none / ascending / descending。
