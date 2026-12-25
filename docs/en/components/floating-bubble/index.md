---
layout: doc
outline: deep
title: FloatingBubble
titleTemplate: SeeYouUI - FloatingBubble
description: SeeYouUI SeeFloatingBubble
iframeSrc: /pages/seeFloatingBubble/index
---

# FloatingBubble

> Draggable floating bubble with axis limits, magnetic snap, and controlled offset. Prefer Fab for themed action buttons.

## Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     OK     |  OK  |   OK   |

## Examples

### Basic

```html:line-numbers {}
<see-floating-bubble icon="💬" @on-click="onOpen" />
```

### Vertical + magnet Y

```html:line-numbers {}
<see-floating-bubble axis="y" magnetic="y" icon="☎" />
```

### Locked

```html:line-numbers {}
<see-floating-bubble axis="lock" icon="★" />
```

### Controlled offset

```html:line-numbers {}
<see-floating-bubble v-model:offset="offset" @on-offset-change="onChange" />
```

## Keyboard

The root `role="button"` has `tabindex` `0` when enabled and `-1` when disabled, so a disabled bubble is not in the tab order. On H5, Enter or Space emits `on-click` and clears the post-drag click lock. The trailing tap after a drag does not emit `on-click`; that tap resets the lock, so a later click can emit again.

## API

### Props

| Prop | Desc | Type | Default |
|------|------|------|--------|
| offset | bubble offset (v-model:offset) | FloatingBubbleOffset | - |
| axis | drag axis; lock disables drag | both / x / y / lock | both |
| magnetic | magnet axis; empty disables; true => x | empty / x / y / boolean | x |
| gap | Edge gap (px). A number is used for both axes. An object uses `x` and `y` separately, and a missing axis is treated as 24 | number / FloatingBubbleGap | 24 |
| icon | icon | string | speech emoji |
| size | diameter (rpx) | number | 96 |
| z-index | z-index | number | 999 |
| bg-color | background | string | primary |
| color | foreground | string | dark-text |
| is-disabled | disabled | boolean | false |
| aria-label | a11y. Empty falls back to the fixed Chinese string `浮动气泡` | string | '' |
| right / bottom / left / top | initial edge offsets (px) | number | right/bottom 24 |

### Events

| Event | Desc | Callback args |
|------|------|------|
| on-click | click (skipped after drag) | - |
| update:offset | offset changed | `(offset: FloatingBubbleOffset)` |
| on-offset-change | drag ended (after magnet) | `(offset: FloatingBubbleOffset)` |

### Slots

| Name | Desc |
|------|------|
| default | custom content |

## Theming

Shadow uses `--see-floating-bubble-shadow` (deepened in dark mode).
