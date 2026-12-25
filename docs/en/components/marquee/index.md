---
layout: doc
outline: deep
title: Marquee
titleTemplate: SeeYouUI - Marquee
description: SeeYouUI seeMarquee marquee
iframeSrc: /pages/seeMarquee/index
---

# Marquee

Infinite marquee for text or custom slot content. Supports left/right/up/down, speed/gap/delay, and touch or controlled pause.

## Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     OK     |  OK  |   OK   |

## Examples

### Basic

```html:line-numbers {}
<see-marquee text="Welcome to SeeYouUI" is-force-scroll />
```

### Reverse / vertical

```html:line-numbers {}
<see-marquee text="Rightward" direction="right" is-force-scroll />
<see-marquee text="Upward" direction="up" :height="48" is-force-scroll />
```

### Custom slot

```html:line-numbers {}
<see-marquee :gap="40" is-force-scroll>
  <see-tag type="primary">New</see-tag>
  <text> SeeYouUI </text>
</see-marquee>
```

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| text | Plain text (or use default slot) | string | '' |
| direction | Direction | left \| right \| up \| down | left |
| speed | Speed in px/s. A value below 1 is treated as 1. One scroll cycle lasts at least 0.5 seconds | number | 50 |
| delay | Start delay ms | number | 0 |
| gap | Gap between copies. A number is suffixed with `px`. A non-empty string is used as-is; an empty string is treated as `0`. When computing the scroll duration, a string is parsed with parseFloat, and a value that is not a finite number counts as 0 | number \| string | 24 |
| height | Height for vertical mode. A number is suffixed with `px`; a string is used as-is | number \| string | 40 |
| is-loop | Loop | boolean | true |
| is-paused | Controlled pause | boolean | false |
| is-pause-on-touch | Pause on touch | boolean | true |
| is-force-scroll | Scroll even when content fits | boolean | false |
| aria-label | Accessibility label. Empty falls back to text, then the fixed Chinese string `跑马灯` when text is also empty | string | '' |

### Events

| Event | Description |
|-------|-------------|
| on-click | Click |

### Methods

| Method | Description |
|--------|-------------|
| play | Play / resume |
| pause | Pause |
| reset | Reset then play |

### Slots

| Name | Description |
|------|-------------|
| default | Custom scrolling content |
