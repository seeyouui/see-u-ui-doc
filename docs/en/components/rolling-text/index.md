---
layout: doc
outline: deep
title: RollingText
titleTemplate: SeeYouUI - RollingText
description: SeeYouUI SeeRollingText component
iframeSrc: /pages/seeRollingText/index
---

# RollingText

> Digit/character flip animation for amounts, stats, and prize reveals.

## Platform

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## Example

```html:line-numbers {}
<see-rolling-text :text="1234" :start-text="0" />
```

```html:line-numbers {}
<see-rolling-text text="8888" start-text="0000" direction="down" stop-order="rtl" />
```

## API

### Props

| Prop | Description | Type | Default |
|------|------|------|--------|
| text | Target text | `string \| number` | `''` |
| start-text | Start text | `string \| number` | `''` | Aligned to the length of the target text. An empty value is filled with zeros to the target length. A shorter value is padded with zeros on the left. A longer value keeps only the trailing characters that match the target length |
| duration | Duration ms | `number` | `1000` |
| direction | Direction | `'up' \| 'down'` | `up` |
| stop-order | Stop order | `'ltr' \| 'rtl'` | `ltr` |
| height | Column height (rpx) | `number` | `40` |
| auto-start | Auto start | `boolean` | `true` |
| color | Text color | `string` | `''` |
| font-size | Font size (rpx) | `number` | `40` |
| font-weight | Font weight | `number \| string` | `600` |

### Events

| Event | Description |
|------|------|
| on-finish | Animation finished. After a start, scrolling begins 30ms later, and the event fires `duration * 2` milliseconds after that, so it fires about `30 + duration * 2` milliseconds after the start. Column stop delays are spread across the column count, and the latest column delay is less than `duration` |

### Methods

| Method | Description |
|------|------|
| start | Start animation |
