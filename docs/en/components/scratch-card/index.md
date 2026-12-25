---
layout: doc
outline: deep
title: ScratchCard
titleTemplate: SeeYouUI - ScratchCard
description: SeeYouUI Component Library seeScratchCard component
iframeSrc: /pages/seeScratchCard/index
---

# ScratchCard

> A canvas-based scratch card component. Users scratch off a top coating layer to reveal the prize content underneath. Supports custom coating colors/text, brush size, and auto-reveal on threshold. Ideal for marketing campaigns, lotteries, red packets, and other interactive scenarios.

## Platform Differences

| App (vue) | App (nvue) | H5  | Mini Program |
| --------- | ---------- | --- | ------------ |
| √         | √          | √   | √            |

## Basic Usage

- Place the prize content in the default slot. Set `coverText` for hint text on the coating.
- The component automatically handles touch-scratch trails and reveals when the `threshold` (default 60%) is reached.

```html:line-numbers {}
<see-scratch-card :width="300" :height="160" cover-text="Scratch here">
  <view class="prize">🎉 You won a ¥10 red packet!</view>
</see-scratch-card>
```

## Custom Coating Color

- Use `coverColor` for the coating background and `coverTextColor` for the text color.

```html:line-numbers {}
<see-scratch-card :width="300" :height="160" cover-color="#ff6b6b" cover-text="Scratch & win" cover-text-color="#fff">
  <view>🎁 50 Points</view>
</see-scratch-card>
```

## Gold Coating + Custom Threshold

- Set `brushSize` for scratch brush radius and `threshold` for the auto-reveal percentage.

```html:line-numbers {}
<see-scratch-card
  :width="300"
  :height="160"
  cover-color="#e8b830"
  cover-text="Scratch here"
  :brush-size="30"
  :threshold="40"
>
  <view>🏆 Free Order Coupon x1</view>
</see-scratch-card>
```

## Disabled Mode

- Set `isDisabled` to `true` to prevent scratching.

```html:line-numbers {}
<see-scratch-card :width="300" :height="160" is-disabled cover-text="Scratch here">
  <view>Expired</view>
</see-scratch-card>
```

## Events

- `onStart` — fires on the first scratch (once per session).
- `onProgress` — fires as scratch progress changes (percentage).
- `onComplete` — fires when the threshold is reached, once per scratch cycle (it can fire again after `reset`).
- A touch interrupted by the system (`touchcancel`) ends the current scratch, and touch events without points are ignored. On mini programs, touch points without client/page coordinates use the canvas-relative `x/y` (see-u-ui #237).

```html:line-numbers {}
<see-scratch-card
  @on-start="onStart"
  @on-progress="onProgress"
  @on-complete="onComplete"
>
  <view>Prize content</view>
</see-scratch-card>

<script lang="ts" setup>
const onStart = () => console.log('Scratch started')
const onProgress = (percent: number) => console.log('Progress', percent, '%')
const onComplete = (percent: number) => console.log('Revealed', percent, '%')
</script>
```

## API

### Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| width | Width (number = rpx). A string is used as the CSS width as-is. For the canvas size, a string is parsed with parseFloat and treated as px, ignoring any unit in the string; a parsed result of 0 or an unparsable string falls back to 300. Non-H5 uses that size as the canvas size. H5 prefers the canvas display width, and uses that size only when the display width is 0 | `number \| string` | `600` |
| height | Height (number = rpx). A string is used as the CSS height as-is. For the canvas size, a string is parsed with parseFloat and treated as px, ignoring any unit in the string; a parsed result of 0 or an unparsable string falls back to 150. Non-H5 uses that size as the canvas size. H5 prefers the canvas display height, and uses that size only when the display height is 0 | `number \| string` | `300` |
| coverColor | Cover color (H5 resolves CSS vars at draw time) | `string` | `'#b8b8b8'` |
| coverImage | Coating image URL (overrides coverColor) | `string` | `''` |
| coverText | Coating text. Empty uses the locale pack: `刮一刮` in Chinese, `Scratch Here` in English | `string` | `''` |
| coverTextColor | Cover text color (H5 resolves CSS vars at draw time; use hex/rgb on MP) | `string` | `'#ffffff'` |
| coverTextSize | Coating text font size (rpx) | `number` | `40` |
| brushSize | Scratch brush radius (rpx) | `number` | `40` |
| threshold | Reveal threshold percentage (0-100). The value actually used is clamped between 0 and 100; a value that cannot be converted to a finite number is treated as 60 | `number` | `60` |
| isDisabled | Disabled | `boolean` | `false` |
| autoReveal | Auto-reveal on threshold | `boolean` | `true` |
| canvasId | Canvas ID (unique when multiple instances). Auto-generated when empty | `string` | `''` |

### Events

| Event | Description | Payload |
| --- | --- | --- |
| onStart | First scratch started | - |
| onProgress | Scratch progress changed | `percent: number` |
| onComplete | Threshold reached | `percent: number` |

### Expose

| Method | Description | Params |
| --- | --- | --- |
| reveal | Manually reveal (clear all coating) | - |
| reset | Reset coating (start over) | - |
| getProgress | Get current scratch percentage | - |

### Slots

| Name | Description |
| --- | --- |
| default | Prize content (hidden under the coating) |
