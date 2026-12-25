---
layout: doc
outline: deep
title: Descriptions 描述列表
titleTemplate: SeeYouUI - Descriptions 描述列表
description: SeeYouUI 组件库 seeDescriptions 描述列表组件
iframeSrc: /pages/seeDescriptions/index
---

# Descriptions 描述列表

成组展示多个只读字段：支持多列、边框、水平/垂直排版与自定义插槽，适合详情页与订单信息。

## 基础用法

```vue
<template>
  <see-descriptions title="用户信息" :items="items" />
</template>
```

## 边框双列

```vue
<template>
  <see-descriptions bordered :column="2" :items="items" />
</template>
```

## 垂直排版

```vue
<template>
  <see-descriptions layout="vertical" :items="items" />
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| title | string | '' | 标题 |
| items | DescriptionsItem[] | [] | 描述项 |
| column | number | 1 | 一行数量。小于 1、为 0 或无法转成数字时按 1 处理 |
| bordered | boolean | false | 边框 |
| size | small / default / large | default | 尺寸 |
| layout | horizontal / vertical | horizontal | 排版 |
| labelWidth | string | 160rpx | 标签宽度（水平） |
| colon | boolean | true | 标签后冒号 |
| labelColor | string | tips | 标签颜色 |
| contentColor | string | text | 内容颜色 |
| ariaLabel | string | '' | 无障碍标签 |

### DescriptionsItem

| 字段 | 类型 | 说明 |
|------|------|------|
| label | string | 标签 |
| value | string / number | 内容 |
| span | number | 占据列数。未传或为 0 时按 1 处理，小于 1 时按 1 处理，大于 column 时按 column 处理 |
| isHidden | boolean | 隐藏 |
| key | string / number | 键 |

## Events

| 事件 | 说明 |
|------|------|
| onClickItem | 点击某一项，参数 { item, index } |

## Slots

| 名称 | 说明 |
|------|------|
| title | 自定义标题 |
| extra | 标题右侧扩展 |
| label | 自定义标签，作用域 { item, index } |
| item | 自定义内容，作用域 { item, index } |
