---
layout: doc
outline: deep
title: CellGroup 单元格分组
titleTemplate: SeeYouUI - CellGroup 单元格分组
description: SeeYouUI 组件库 seeCellGroup 单元格分组组件
iframeSrc: /pages/seeCellGroup/index
---

# CellGroup 单元格分组

包裹多个 [Cell](/components/cell/)：分组标题、圆角卡片（inset）、外边框；分组内末行自动去掉底边框，适合设置页与表单列表。

## 基础用法

```vue
<template>
  <see-cell-group title="设置">
    <see-cell title="昵称" value="Mike" is-link />
    <see-cell title="手机号" value="138****0000" />
  </see-cell-group>
</template>
```

## 圆角卡片

```vue
<template>
  <see-cell-group title="账号" is-inset>
    <see-cell title="安全中心" is-link />
    <see-cell title="隐私" is-link />
  </see-cell-group>
</template>
```

## 无外边框

```vue
<template>
  <see-cell-group title="设置" :border="false">
    <see-cell title="昵称" value="Mike" />
  </see-cell-group>
</template>
```

## 自定义标题

```vue
<template>
  <see-cell-group is-inset>
    <template #title>
      <text style="color: var(--see-primary); font-weight: 600">我的服务</text>
    </template>
    <see-cell title="关于" is-link />
  </see-cell-group>
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| title | string | `''` | 分组标题 |
| isInset | boolean | `false` | 圆角卡片（左右留白） |
| border | boolean | `true` | 外边框（非 inset 为顶/底；inset 为描边） |
| ariaLabel | string | `''` | 无障碍标签（无 title 时建议传入） |

## Slots

| 名称 | 说明 |
|------|------|
| default | 分组内容（通常为多个 SeeCell） |
| title | 自定义标题 |

## 无障碍

根节点 `role="group"`，`aria-label` 优先使用 `ariaLabel`，否则回退到 `title`。
