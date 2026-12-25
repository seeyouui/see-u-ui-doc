---
layout: doc
outline: deep
title: Timeline 时间轴
titleTemplate: SeeYouUI - Timeline 时间轴
description: SeeYouUI seeTimeline 时间轴
iframeSrc: /pages/seeTimeline/index
---

# Timeline 时间轴

垂直时间轴：事件节点、时间与内容，支持倒序、空心/图标节点。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     OK     |  OK  |   OK   |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-timeline :items="items" @on-click="onClick" />
```

### 倒序

```html:line-numbers {}
<see-timeline :items="items" is-reverse />
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| items | 数据 | TimelineItem[] | [] |
| direction | 方向 | vertical | vertical |
| active-color | 默认节点色 | string | primary |
| line-color | 轴线色 | string | border |
| is-reverse | 倒序 | boolean | false |
| aria-label | 无障碍标签 | string | 时间轴 |

### TimelineItem

| 字段 | 说明 |
|------|------|
| title / content / time | 文案 |
| color / icon | 节点色 / 图标 |
| isHollow | 空心点 |

### Events

| 事件名 | 说明 | 回调 |
|--------|------|------|
| on-click | 点击项。index 是 items 中的原始下标；倒序时仍按原始顺序计算 | (item, index) |

### Slots

| 名称 | 说明 |
|------|------|
| item | 自定义项 `{ item, index }`。index 是当前展示顺序的下标 |

## 无障碍

`role=list` / `listitem`。
