---
layout: doc
outline: deep
title: Popover
titleTemplate: SeeYouUI - Popover
description: SeeYouUI SeePopover bubble card
iframeSrc: /pages/seePopover/index
---

# Popover

> A bubble card that appears after clicking or hovering a trigger. Common for action menus and rich tips. Unlike Tooltip, Popover supports custom content slots.

## Platform Compatibility

| App (vue) | App (nvue) | H5 | Mini Program |
| :-------: | :--------: | :-: | :----------: |
|     √     |      √     |  √  |       √      |

- `trigger="hover"` works only on H5: the `mouseenter` / `mouseleave` handlers are wrapped in `#ifdef H5`. On App and mini programs, hovering does not open or close the popover.

- On opening, the component measures its trigger and content. Near an edge, it shifts the bubble toward the viewport interior, allowing a 16 px margin when space permits. On H5, a click inside the content keeps the popover open by default. Click outside to close it.

## Basic Usage

- Control visibility with `v-model:show`.
- Default trigger is `click`.

```html:line-numbers {}
<see-popover v-model:show="show">
  <see-button title="Open" />
  <template #content>
    <view style="padding: 20rpx;">
      <text>Popover content</text>
    </view>
  </template>
</see-popover>
```

## Placement

- Set `position` to one of 12 directions. Default is `bottom`.

```html:line-numbers {}
<see-popover v-model:show="showTop" position="top">
  <see-button title="Top" />
  <template #content>
    <view style="padding: 20rpx;"><text>Top content</text></view>
  </template>
</see-popover>

<see-popover v-model:show="showBottom" position="bottom">
  <see-button title="Bottom" />
  <template #content>
    <view style="padding: 20rpx;"><text>Bottom content</text></view>
  </template>
</see-popover>

<see-popover v-model:show="showLeft" position="left">
  <see-button title="Left" />
  <template #content>
    <view style="padding: 20rpx;"><text>Left content</text></view>
  </template>
</see-popover>

<see-popover v-model:show="showRight" position="right">
  <see-button title="Right" />
  <template #content>
    <view style="padding: 20rpx;"><text>Right content</text></view>
  </template>
</see-popover>
```

## Trigger

- `trigger` supports `click`, `hover`, and `manual`. Default is `click`.

```html:line-numbers {}
<see-popover v-model:show="show1" trigger="click">
  <see-button title="Click" />
  <template #content>
    <view style="padding: 20rpx;"><text>Click content</text></view>
  </template>
</see-popover>

<see-popover v-model:show="show2" trigger="hover">
  <see-button title="Hover" />
  <template #content>
    <view style="padding: 20rpx;"><text>Hover content</text></view>
  </template>
</see-popover>
```

## Title

- Set the popover title with `title`.

```html:line-numbers {}
<see-popover v-model:show="show" title="Title">
  <see-button title="With title" />
  <template #content>
    <view style="padding: 20rpx;">
      <text>Detailed content goes here.</text>
    </view>
  </template>
</see-popover>
```

## Close Button

- Set `isShowCloseBtn` to `true` to show the close button.

```html:line-numbers {}
<see-popover v-model:show="show" title="Closable" is-show-close-btn>
  <see-button title="Show close" />
  <template #content>
    <view style="padding: 20rpx;">
      <text>Use the close button to dismiss.</text>
    </view>
  </template>
</see-popover>
```

## Click Behavior

- `isCloseOnClickOutside` (default `true`): close when clicking outside.
- `isCloseOnClickContent` (default `false`): close when clicking content.

```html:line-numbers {}
<see-popover v-model:show="show" :is-close-on-click-outside="false">
  <see-button title="Keep open outside" />
  <template #content>
    <view style="padding: 20rpx;"><text>Outside clicks do not close</text></view>
  </template>
</see-popover>

<see-popover v-model:show="show" is-close-on-click-content>
  <see-button title="Close on content" />
  <template #content>
    <view style="padding: 20rpx;"><text>Content clicks close</text></view>
  </template>
</see-popover>
```

## Disabled

- Set `isDisabled` to `true` to disable the popover. It will not open.

```html:line-numbers {}
<see-popover v-model:show="show" is-disabled>
  <see-button title="Disabled" />
  <template #content>
    <view style="padding: 20rpx;"><text>Will not open</text></view>
  </template>
</see-popover>
```

## Hide Arrow

- Set `isShowArrow` to `false` to hide the arrow.

```html:line-numbers {}
<see-popover v-model:show="show" :is-show-arrow="false">
  <see-button title="No arrow" />
  <template #content>
    <view style="padding: 20rpx;"><text>No arrow</text></view>
  </template>
</see-popover>
```

## Custom Width

- `width` default `auto`; `maxWidth` default `500rpx`.

```html:line-numbers {}
<see-popover v-model:show="show" width="400rpx">
  <see-button title="Custom width" />
  <template #content>
    <view style="padding: 20rpx;"><text>Width 400rpx</text></view>
  </template>
</see-popover>
```

## API

### Props

| Prop | Description | Type | Default | Options |
|------|-------------|------|---------|---------|
| show | Visible (v-model) | `Boolean` | `false` | - |
| position | Placement | `String` | `'bottom'` | `top` / `top-left` / `top-right` / `bottom` / `bottom-left` / `bottom-right` / `left` / `left-top` / `left-bottom` / `right` / `right-top` / `right-bottom` |
| trigger | Trigger | `String` | `'click'` | `click` / `hover` / `manual` |
| title | Title | `String` | `''` | - |
| width | Width | `String` | `'auto'` | - |
| maxWidth | Max width | `String` | `'500rpx'` | - |
| offset | Offset (rpx) | `Number` | `12` | - |
| zIndex | z-index | `Number` | `2000` | - |
| isShowArrow | Show arrow | `Boolean` | `true` | - |
| isShowCloseBtn | Show close button | `Boolean` | `false` | - |
| isCloseOnClickOutside | Close on outside click | `Boolean` | `true` | - |
| isCloseOnClickContent | Close on content click | `Boolean` | `false` | - |
| isDisabled | Disabled | `Boolean` | `false` | - |
| isAnimated | Enable animation | `Boolean` | `true` | - |
| duration | Animation ms | `Number` | `250` | - |

### Events

| Event | Description | Args |
|-------|-------------|------|
| onOpen | Opened | - |
| onClose | Closed | - |
| update:show | v-model sync | `show: Boolean` |

### Slots

| Slot | Description |
|------|-------------|
| default | Trigger element |
| title | Custom header title content |
| content | Popover body content |
| footer | Custom footer action area |

### Expose

| Method | Description | Type |
|--------|-------------|------|
| show | Programmatically show the popover | `() => void` |
| hide | Programmatically hide the popover | `() => void` |
| updatePosition | Recalculate popover position (useful after layout or scroll changes) | `() => void` |
