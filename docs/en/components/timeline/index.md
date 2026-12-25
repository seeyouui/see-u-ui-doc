---
layout: doc
outline: deep
title: Timeline
titleTemplate: SeeYouUI - Timeline
description: SeeYouUI SeeTimeline
iframeSrc: /pages/seeTimeline/index
---

# Timeline

Vertical timeline for events: nodes, time, content; reverse and hollow/icon dots.

## Platform

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     OK     |  OK  |   OK   |

## Examples

### Basic

```html:line-numbers {}
<see-timeline :items="items" @on-click="onClick" />
```

### Reverse

```html:line-numbers {}
<see-timeline :items="items" is-reverse />
```

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| items | Data | TimelineItem[] | [] |
| direction | Direction | vertical | vertical |
| active-color | Dot color | string | primary |
| line-color | Axis color | string | border |
| is-reverse | Reverse | boolean | false |
| aria-label | A11y label (zh-CN: 时间轴) | string | (zh-CN) |

### TimelineItem

| Field | Description |
|-------|-------------|
| title / content / time | Text fields |
| color / icon | Node color / icon |
| isHollow | Hollow dot |

### Events

| Event | Description | Params |
|-------|-------------|--------|
| on-click | Item clicked. index is the original index in items, including when reversed | `(item, index)` |

### Slots

| Slot | Description |
|------|-------------|
| item | Custom item `{ item, index }`. index is the index in the displayed order |

## Accessibility

`role=list` / `listitem`.
