---
layout: doc
outline: deep
title: TextEllipsis
titleTemplate: SeeYouUI - TextEllipsis
description: SeeYouUI SeeTextEllipsis text ellipsis
iframeSrc: /pages/seeTextEllipsis/index
---

# TextEllipsis

> Truncate long text by rows with expand/collapse and start/middle/end ellipsis positions.

## Platform

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## Examples

```html:line-numbers {}
<see-text-ellipsis content="A very long sentence that will be truncated." />
```

```html:line-numbers {}
<see-text-ellipsis :rows="3" content="Multi-line sample" expand-text="Expand" collapse-text="Collapse" />
```

## API

### Props

| Prop | Description | Type | Default |
|------|------|------|--------|
| content | Text content | string | '' |
| rows | Visible rows | number | 1 |
| expand-text | Expand label | string | 展开 |
| collapse-text | Collapse label | string | 收起 |
| dots | Ellipsis marks | string | ... |
| position | Ellipsis position | start / middle / end | end |
| is-expandable | Allow expand/collapse | boolean | true |
| custom-class | Custom class | string | '' |

### Events

| Event | Description |
|------|------|
| on-click-action | Action tapped |
| on-expand | Expanded |
| on-collapse | Collapsed |

### Methods

| Method | Description |
|------|------|
| toggle | Toggle expand |
