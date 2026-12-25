---
layout: doc
outline: deep
title: Barrage
titleTemplate: SeeYouUI - Barrage
description: SeeYouUI SeeBarrage component
iframeSrc: /pages/seeBarrage/index
---

# Barrage

> Lightweight danmaku overlay with multiple lanes, color/speed, list seeding and `add()`.

## Platform

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## Example

```html:line-numbers {}
<see-barrage :list="[{ text: 'Hello' }, { text: 'Barrage', color: '#3c9cff' }]" />
```

```ts:line-numbers {}
barrageRef.value?.add({ text: 'New barrage', speed: 1.2 })
```

## Invalid Values and List Entries

`height`, `duration`, and `fontSize` fall back to `240`, `8000`, and `28` when the value is non-finite, non-positive, or cannot be converted to a number. A numeric string is converted to a number first. The `duration` fallback avoids a `0ms` animation that never fires its end event and leaves the barrage on screen.

A `list` that is not an array is not pushed. A string passed in `list` or to `add()` is treated as the text. `null`, `undefined`, and other non-object entries are ignored. When an entry's `text` is `null` or `undefined`, it is shown as an empty string; other values are converted to strings. An entry's `speed` is treated as 1 when it is non-finite, non-positive, or cannot be converted to a number. Each barrage key includes an increasing sequence number, so duplicate `id` values do not produce duplicate keys.

When `autoPlay` changes from `false` to `true`, list items that have not been pushed yet are pushed. After the component unmounts, a later `add()` call or a late animation-end event is ignored, and `onEnd` is not emitted.

## API

### Props

| Prop | Description | Type | Default |
|------|------|------|--------|
| list | Barrage items. Items are pushed only when `auto-play` is `true`. When the same array grows, only the newly appended items are pushed. When the array is replaced with a new array, every item is pushed again from the start, including items that were already shown. Changing a field of an existing item does not push it again | `BarrageItem[]` | `[]` |
| rows | Lanes. A non-finite, non-positive, or non-numeric value falls back to 4. A positive fraction is floored, and a result below 1 is treated as 1. A numeric string is converted to a number first | `number` | `4` |
| height | Height rpx | `number` | `240` |
| duration | Base duration ms | `number` | `8000` |
| auto-play | Auto play list | `boolean` | `true` |
| is-paused | Pause | `boolean` | `false` |
| font-size | Font size (rpx) | `number` | `28` |
| color | Default text color | `string` | `''` |
| aria-label | Accessibility label. Empty falls back to the fixed Chinese string `弹幕` | `string` | `''` |

### Events

| Event | Description | Callback args |
|------|------|------|
| on-end | Triggered when a single barrage item finishes | `(item: BarrageItem)` |


### BarrageItem

| Field | Description | Type |
|------|------|------|
| id | Unique id; generated when omitted | `string \| number` |
| text | Barrage text | `string` |
| color | Color | `string` |
| speed | Speed multiplier; larger is faster. Missing, `0`, or a value not greater than 0 is treated as 1 | `number` |

### Methods

| Method | Description |
|------|------|
| add | Append a barrage (`string` or `BarrageItem`) |
