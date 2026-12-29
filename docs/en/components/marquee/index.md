---
layout: doc
title: Marquee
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

On H5, browsers with `ResizeObserver` remeasure the slot when its size changes, including after an image loads. This preserves the pause state and any start delay already in progress. Mini programs and hosts without resize observation remeasure on component updates. If only a native child changes, bind the corresponding message to `text` as well to trigger an update.

```html:line-numbers {}
<see-marquee :gap="40" is-force-scroll>
  <see-tag type="primary">New</see-tag>
  <text> SeeYouUI </text>
</see-marquee>
```

### Controlled pause

Set `is-force-scroll` to scroll a short message. Use `is-paused` to hold the current position and resume from there. The start delay applies once per play request.

```vue:line-numbers {}
<template>
  <see-marquee text="Next stop" direction="down" :height="48" is-force-scroll :is-paused="paused" />
  <button @click="paused = !paused">{{ paused ? 'Resume' : 'Pause' }}</button>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const paused = ref(false)
</script>
```

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| text | Plain text (or use default slot) | string | '' |
| direction | Direction | left \| right \| up \| down | left |
| speed | Speed in px/s. A value below 1 is treated as 1. One scroll cycle lasts at least 0.5 seconds | number | 50 |
| delay | Start delay ms | number | 0 |
| gap | Space between copies. Numbers use `px`. A non-empty string keeps its CSS unit, and an empty string becomes `0`. The measured distance already includes this gap. | number \| string | 24 |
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
