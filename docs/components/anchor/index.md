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

`role=navigation`；激活项 `aria-current=true`。每个锚点项为 `role="link"` 且 `tabindex="0"`，可以获得焦点。仅 H5 上，焦点在锚点项时按 Enter 或 Space 会激活该项，效果与点击相同。

## 滚动与平台差异

- 点击锚点后：H5 用 `window.scrollTo` 平滑滚动到对应元素，并减去 `offsetTop`。其他平台调用 `uni.pageScrollTo`，选择器为 `'#' + id`，`duration` 为 300；失败时滚到 `scrollTop: 0`。
- 滚动时高亮当前节：H5 根据各锚点元素的位置更新激活项。小程序和 App 在页面滚动，或传入的 `scrollTop` 变化时，从页面范围查询各锚点目标的位置并更新激活项，父级不必传入 `scrollTop`。只有有限数字的 `scrollTop` 会触发测量；挂载时如果已经传入有限数字的 `scrollTop`，也会测量一次。
- 小程序和 App 会忽略过期的查询结果，以及卸载之后才返回的测量回调。卸载时会取消尚未执行的滚动测量帧，各平台都如此。
