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


::: tip Text prop defaults
SeeYouUI ships Chinese literal defaults for many text props (see source @default). English docs mark those defaults as (zh-CN) and give an EN gloss in the description — pass the prop explicitly to localize.
:::

## API

### Props

| Prop | Description | Type | Default |
|------|------|------|--------|
| content | Text content | string | '' |
| rows | Visible rows | number | 1 |
| expand-text | Expand label (EN gloss: Expand) | string | `(zh-CN)` |
| collapse-text | Collapse label (EN gloss: Collapse) | string | `(zh-CN)` |
| dots | Ellipsis marks | string | ... |
| position | Ellipsis position. When rows is greater than 1, the ellipsis is always at the end | start / middle / end | end |
| is-expandable | Allow expand/collapse | boolean | true |
| custom-class | Custom class | string | '' |

### Events

| Event | Description | Callback args |
|------|------|------|
| on-click-action | Action tapped | `(expanded: boolean)` |
| on-expand | Expanded | - |
| on-collapse | Collapsed | - |

### Methods

| Method | Description |
|------|------|
| toggle | Toggle expand |
