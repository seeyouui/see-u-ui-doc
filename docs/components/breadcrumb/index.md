---
layout: doc
outline: deep
title: Breadcrumb 面包屑
titleTemplate: SeeYouUI - Breadcrumb 面包屑
description: SeeYouUI seeBreadcrumb 面包屑
iframeSrc: /pages/seeBreadcrumb/index
---

# Breadcrumb 面包屑

页面路径面包屑：支持站内 `to` / 外链 `href`、自定义分隔符、中间折叠与禁用项。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     -      |  OK  |   OK   |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-breadcrumb :items="[{ text: '首页', to: '/pages/index/index' }, { text: '分类' }, { text: '详情' }]" />
```

### 自定义分隔符

```html:line-numbers {}
<see-breadcrumb separator=">" :items="items" />
```

### 中间折叠

```html:line-numbers {}
<see-breadcrumb :max-count="4" :items="longItems" />
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| items | 面包屑项 | BreadcrumbItem[] | [] |
| separator | 分隔符 | string | / |
| max-count | 超过后中间折叠（0 不折叠）。小于 3 时不折叠中间项；折叠时保留第一项和末尾 `maxCount - 2` 项，末尾至少保留 1 项 | number | 0 |
| size | 尺寸 | small / default / large | default |
| is-replace | 全局 redirectTo | boolean | false |
| aria-label | 无障碍标签 | string | 面包屑导航 |

### BreadcrumbItem

| 字段 | 说明 | 类型 |
|------|------|------|
| text | 文案 | string |
| to | 站内路径 | string |
| href | 外链 | string |
| disabled | 禁用 | boolean |
| replace | 该项 redirectTo | boolean |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| on-click | 点击项 | ({ item, index }) |

### Slots

| 名称 | 说明 |
|------|------|
| separator | 自定义分隔符 |
| item | 自定义项内容（`item` / `index` / `isLast`） |

## 无障碍

`role=navigation`；当前页 `aria-current=page`；可点击项 `role=link`。

## 链接平台差异

- 点击项只有 `href`、没有 `to` 时：H5 使用 `window.open(href, '_blank')` 打开；其他平台使用 `uni.setClipboardData` 复制该地址。
- 有 `to` 时走站内跳转：默认 `uni.navigateTo`，`replace` 为 true 时用 `uni.redirectTo`；失败后再尝试 `uni.switchTab`。
