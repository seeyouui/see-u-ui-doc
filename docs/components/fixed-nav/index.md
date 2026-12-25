---
layout: doc
outline: deep
title: FixedNav 悬浮导航
titleTemplate: SeeYouUI - FixedNav 悬浮导航
description: SeeYouUI seeFixedNav 悬浮导航
iframeSrc: /pages/seeFixedNav/index
---

# FixedNav 悬浮导航

贴边悬浮导航：展开收起导航项列表，支持左右贴边、遮罩与自定义插槽。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     -      |  OK  |   OK   |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-fixed-nav v-model:show="show" :list="list" @on-select="onSelect" />
```

### 左侧贴边

```html:line-numbers {}
<see-fixed-nav v-model:show="show" position="left" :list="list" />
```

### 无遮罩

```html:line-numbers {}
<see-fixed-nav v-model:show="show" :list="list" :is-overlay="false" />
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| show | 是否展开（v-model:show） | boolean | false |
| list | 导航项 | FixedNavItem[] | [] |
| position | 贴边方向 | left / right | right |
| offset-top | 距顶部。数字会拼上 `px`；字符串原样使用。为 `auto` 或未设置时改用 offset-bottom | number / string | auto |
| offset-bottom | 距底部。数字会拼上 `px`；字符串原样使用。仅在 offset-top 为 `auto` 或未设置时生效 | number / string | 40% |
| active-text | 展开态按钮文案 | string | 收起导航 |
| inactive-text | 收起态按钮文案 | string | 快速导航 |
| is-overlay | 展开时遮罩 | boolean | true |
| is-close-on-click-overlay | 点击遮罩收起 | boolean | true |
| is-close-on-select | 选中后收起 | boolean | true |
| bg-color | 导航条背景 | string | var(--see-bg-color-secondary) |
| active-color | 按钮强调色 | string | var(--see-primary) |
| color | 文字颜色 | string | var(--see-main-color) |
| z-index | 层级 | number | 1100 |
| aria-label | 无障碍标签 | string | 悬浮导航 |

### FixedNavItem

| 字段 | 说明 | 类型 |
|------|------|------|
| id | 唯一标识 | string / number |
| text | 文案 | string |
| icon | 图片 URL / emoji / 字符 | string |
| is-disabled | 是否禁用 | boolean |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:show | 展开状态同步 | boolean |
| on-change | 展开/收起变化 | show |
| on-select | 选中导航项 | { item, index } |
| on-click-overlay | 点击遮罩 | - |

### Slots

| 名称 | 说明 |
|------|------|
| btn | 自定义展开按钮（`show`） |
| list | 自定义整个列表 |
| item | 自定义单项（`item` / `index`） |

## 无障碍

根节点 `role=navigation`，`aria-expanded` 反映展开态；按钮与列表项带禁用语义。
