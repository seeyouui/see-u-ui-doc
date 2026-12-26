---
layout: doc
outline: deep
title: Tooltip
titleTemplate: SeeYouUI - Tooltip
description: SeeYouUI SeeTooltip text tip
iframeSrc: /pages/seeTooltip/index
---

# Tooltip

> Lightweight tip shown on hover, click, or long-press. Supports 12 placements, multiple triggers, and dark/light effects.

## Platform Compatibility

| App (vue) | App (nvue) | H5 | Mini Program |
| :-------: | :--------: | :-: | :----------: |
|     √     |      √     |  √  |       √      |

- `trigger="hover"` works only on H5: the `mouseenter` / `mouseleave` handlers are wrapped in `#ifdef H5`. On App and mini programs, hovering does not open or close the tooltip.

- On opening, the component measures its trigger and content. Near an edge, it shifts the bubble toward the viewport interior, allowing a 16 px margin when space permits. With `trigger="click"`, click the trigger again to hide the tooltip after `hideDelay`.

## Basic Usage

- Set tip text with `content`.
- Default trigger is `longpress` (mobile-friendly).

```html:line-numbers {}
<see-tooltip content="This is a tip">
  <see-button title="Long press" />
</see-tooltip>
```

## Placement

- `position` supports 12 directions.

```html:line-numbers {}
<see-tooltip content="Top tip" position="top">
  <see-button title="Top" />
</see-tooltip>

<see-tooltip content="Bottom tip" position="bottom">
  <see-button title="Bottom" />
</see-tooltip>

<see-tooltip content="Left tip" position="left">
  <see-button title="Left" />
</see-tooltip>

<see-tooltip content="Right tip" position="right">
  <see-button title="Right" />
</see-tooltip>
```

## Trigger

- `trigger`: `hover` / `click` / `longpress` / `manual`.

```html:line-numbers {}
<see-tooltip content="Hover tip" trigger="hover">
  <see-button title="Hover" />
</see-tooltip>

<see-tooltip content="Click tip" trigger="click">
  <see-button title="Click" />
</see-tooltip>

<see-tooltip content="Long press tip" trigger="longpress">
  <see-button title="Long press" />
</see-tooltip>
```

## Manual Control

- Set `trigger="manual"` and control with `v-model:show`.

```html:line-numbers {}
<see-tooltip content="Manual tip" trigger="manual" v-model:show="show">
  <see-button title="Toggle" @click="show = !show" />
</see-tooltip>
```

## Effect

- `effect`: `dark` (default) or `light`.

```html:line-numbers {}
<see-tooltip content="Dark effect" effect="dark">
  <see-button title="Dark" />
</see-tooltip>

<see-tooltip content="Light effect" effect="light">
  <see-button title="Light" />
</see-tooltip>
```

## Custom Content

- Use the `content` slot to customize the tip content.

```html:line-numbers {}
<see-tooltip>
  <see-button title="Custom" />
  <template #content>
    <view style="padding: 10rpx;">
      <text style="color: #ff6b6b;">Custom tip content</text>
    </view>
  </template>
</see-tooltip>
```

## Delay

- Use `delay` to set the delay before the tip is shown.
- Use `hideDelay` to set the delay before the tip is hidden.

```html:line-numbers {}
<see-tooltip content="Show after 500ms" :delay="500">
  <see-button title="Show delay" />
</see-tooltip>

<see-tooltip content="Hide after 500ms" :hide-delay="500">
  <see-button title="Hide delay" />
</see-tooltip>
```

## Disabled

- Set `isDisabled` to `true` to disable the tip. A disabled tooltip does not open.

```html:line-numbers {}
<see-tooltip content="Disabled" is-disabled>
  <see-button title="Disabled" />
</see-tooltip>
```

## Hide Arrow

- Set `isShowArrow` to `false` to hide the arrow.

```html:line-numbers {}
<see-tooltip content="No arrow" :is-show-arrow="false">
  <see-button title="No arrow" />
</see-tooltip>
```

## API

### Props

| Prop | Description | Type | Default | Options |
|------|-------------|------|---------|---------|
| content | Tip text | `String` | `''` | - |
| position | Placement | `String` | `'top'` | `top` / `top-left` / `top-right` / `bottom` / `bottom-left` / `bottom-right` / `left` / `left-top` / `left-bottom` / `right` / `right-top` / `right-bottom` |
| trigger | Trigger | `String` | `'longpress'` | `hover` / `click` / `longpress` / `manual` |
| show | Manual visibility (`trigger='manual'`) | `Boolean` | `false` | - |
| delay | Show delay (ms) | `Number` | `200` | - |
| hideDelay | Hide delay (ms) | `Number` | `200` | - |
| maxWidth | Max width | `String` | `'400rpx'` | - |
| effect | Theme | `String` | `'dark'` | `dark` / `light` |
| offset | Offset (rpx) | `Number` | `8` | - |
| zIndex | z-index | `Number` | `2000` | - |
| isDisabled | Disabled | `Boolean` | `false` | - |
| isShowArrow | Show arrow | `Boolean` | `true` | - |
| isAnimated | Enable animation | `Boolean` | `true` | - |
| duration | Animation ms | `Number` | `200` | - |

### Events

| Event | Description | Args |
|-------|-------------|------|
| onOpen | Opened | - |
| onClose | Closed | - |
| update:show | v-model sync (manual) | `show: Boolean` |

### Slots

| Slot | Description |
|------|-------------|
| default | Trigger element |
| content | Custom tip body |

### Expose

| Method | Description | Type |
|--------|-------------|------|
| show | Programmatically show the tooltip | `() => void` |
| hide | Programmatically hide the tooltip | `() => void` |
| updatePosition | Recalculate tooltip position | `() => void` |
