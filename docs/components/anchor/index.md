---
layout: doc
outline: deep
title: Anchor 锚点导航
titleTemplate: SeeYouUI - Anchor 锚点导航
description: SeeYouUI seeAnchor 锚点导航
iframeSrc: /pages/seeAnchor/index
---

# Anchor 锚点导航

页面章节锚点：点击滚动定位、滚动高亮当前节，支持垂直/水平布局与受控 `modelValue` / `scrollTop`。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     -      |  OK  |   OK   |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-anchor :items="[{ href: '#intro', title: '简介' }, { href: '#api', title: 'API' }]" />
```

### 水平布局

```html:line-numbers {}
<see-anchor direction="horizontal" :is-show-ink="false" :items="items" />
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| items | 锚点列表 | AnchorItem[] | [] |
| offset-top | 滚动偏移（px） | number | 0 |
| model-value / v-model | 受控当前锚点 | string | empty |
| scroll-top | 外部滚动位置（MP 透传） | number | — |
| direction | 布局 | vertical / horizontal | vertical |
| is-show-ink | 垂直指示条 | boolean | true |
| aria-label | 无障碍标签 | string | 页面锚点导航 |

### AnchorItem

| 字段 | 说明 | 类型 |
|------|------|------|
| href | 目标 id（可带 #） | string |
| title | 标题 | string |
| children | 子锚点 | AnchorItem[] |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| on-click | 点击 | ({ href, title }) |
| on-change | 激活变化 | href |
| update:modelValue | v-model | href |

### Methods

| 方法名 | 说明 |
|--------|------|
| scrollTo | 滚动到指定锚点 |

## 无障碍

`role=navigation`；激活项 `aria-current=true`。
