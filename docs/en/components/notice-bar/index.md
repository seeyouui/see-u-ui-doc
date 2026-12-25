---
layout: doc
outline: deep
title: NoticeBar
titleTemplate: SeeYouUI - NoticeBar
description: SeeYouUI SeeNoticeBar notice ticker
iframeSrc: /pages/seeNoticeBar/index
---

# NoticeBar

> Notice / announcement bar with horizontal scroll, vertical carousel, closable mode, and icons.

## Platform Compatibility

| App (vue) | App (nvue) | H5 | Mini Program |
| ---------- | ----------- | --- | ------ |
| √          | √           | √   | √      |

## Basic Usage

- Set notice text with `text`.

```html:line-numbers {}
<see-notice-bar text="This is a notice. Long text scrolls automatically." />
```

## Types

- `type` defaults to `info`.

```html:line-numbers {}
<see-notice-bar type="info" text="Info notice." />
<see-notice-bar type="warning" text="Warning notice." />
<see-notice-bar type="error" text="Error notice." />
```

## Scroll Control

- Disable scroll with `isScrollable="false"`.
- `speed` is px/s (default 50).
- `delay` is start pause in ms (default 1000).

```html:line-numbers {}
<see-notice-bar text="Default scroll speed." />
<see-notice-bar text="Faster scroll." :speed="100" />
<see-notice-bar text="Longer pause before scroll." :delay="3000" />
<see-notice-bar :is-scrollable="false" text="No scroll; overflow is truncated." />
```

## Pause on Touch

- Default pauses while touching; disable with `isPauseOnTouch="false"`.

```html:line-numbers {}
<see-notice-bar text="Pauses while touching, resumes on release." />
<see-notice-bar :is-pause-on-touch="false" text="Does not pause on touch." />
```

## Closable

- Set `isClosable` to `true` to show the close button.
- Closing emits `onClose`.

```html:line-numbers {}
<see-notice-bar is-closable text="Closable notice." />
```

## Icons

- Hide left icon with `isShowIcon="false"`.
- Customize with `icon` / `rightIcon`.

```html:line-numbers {}
<see-notice-bar text="Default speaker icon." />
<see-notice-bar :is-show-icon="false" text="No icon." />
<see-notice-bar icon="📢" text="Custom left icon." />
<see-notice-bar right-icon="➡️" text="With right icon." />
```

## Vertical Carousel

- Enable with `vertical`.
- Pass messages via `messages`.
- Interval via `verticalInterval` (ms, default 3000).

```html:line-numbers {}
<see-notice-bar
  vertical
  :messages="['First notice', 'Second notice', 'Third notice']"
/>
<see-notice-bar
  vertical
  :messages="['Fast one', 'Fast two']"
  :vertical-interval="1500"
/>
```

## Controlled Visibility

- Use `isShow` (`v-model`) to control whether the notice bar is visible.

```html:line-numbers {}
<see-notice-bar v-model:is-show="visible" text="Controlled notice." />
```

## Custom Slots

- Customize the left icon with the `left-icon` slot.
- Customize the right icon/action with the `right-icon` slot.

```html:line-numbers {}
<see-notice-bar text="Custom left and right content.">
  <template #left-icon>
    <text>📢</text>
  </template>
  <template #right-icon>
    <text>View</text>
  </template>
</see-notice-bar>
```

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| text | Notice text | `string` | `''` |
| type | Notice type | `'info' \| 'warning' \| 'error'` | `'info'` |
| speed | Scroll speed (px/s). The scroll duration estimated from the text length is at least 1 second; a negative speed uses 1 second | `number` | `50` |
| delay | Start delay (ms) | `number` | `1000` |
| isScrollable | Enable horizontal scroll | `boolean` | `true` |
| isPauseOnTouch | Pause while touching | `boolean` | `true` |
| isClosable | Show close button | `boolean` | `false` |
| isShowIcon | Show left icon | `boolean` | `true` |
| icon | Left icon | `string` | `''` (empty shows a type icon: `i` for info, `!` for warning, `✕` for error) |
| rightIcon | Right icon | `string` | `''` |
| isShow | Visible (v-model) | `boolean` | `true` |
| vertical | Vertical carousel mode | `boolean` | `false` |
| messages | Messages for vertical mode. When `messages` is empty, `text` is shown. A single message does not rotate. More than one message cycles on `verticalInterval` | `string[]` | `[]` |
| verticalInterval | Vertical interval (ms) | `number` | `3000` |

### Events

| Event | Description |
|-------|-------------|
| onClick | Bar clicked |
| onClose | Closed |
| onRightClick | Right area clicked |
| update:isShow | v-model sync |

### Slots

| Slot | Description |
|------|-------------|
| default | Custom notice content |
| left-icon | Custom left icon content |
| right-icon | Custom right icon / action content |

### Expose

| Method | Description | Type |
|--------|-------------|------|
| start | Start horizontal or vertical scrolling | `() => void` |
| pause | Pause scrolling | `() => void` |
| reset | Reset scroll index and stop playback | `() => void` |
