---
layout: doc
outline: deep
title: AvatarGroup
titleTemplate: SeeYouUI - AvatarGroup
description: SeeYouUI SeeAvatarGroup
iframeSrc: /pages/seeAvatarGroup/index
---

# AvatarGroup

> Stacked avatars with +N overflow badge.

## Platform Support

| App(vue) | App(nvue) | H5 | Mini |
| :---: | :---: | :---: | :---: |
| OK | OK | OK | OK |

## Examples

### Basic

```html:line-numbers {}
<see-avatar-group :avatars="[{ text: 'A' }, { text: 'B' }, { src: 'https://www.seeuui.cn/logo.png' }]" />
```

### Limit count

In the current Git version, the badge takes one of the `max` places and counts all hidden avatars. Four members with `max=3` show A, B and `+2`. With `max=1`, only `+4` appears. Clicking the badge emits `onClick(-1, null)`.

```html:line-numbers {}
<see-avatar-group :max="3" :avatars="[{ text: 'A' }, { text: 'B' }, { text: 'C' }, { text: 'D' }]" />
```

## API

### Props

| Prop | Description | Type | Default |
|------|------|------|--------|
| avatars | Items | AvatarGroupItem[] | [] |
| max | Max visible incl. overflow. `0` or a value below 1 is treated as 1 | number | 5 |
| size | Avatar size | AvatarSize | normal |
| shape | Shape | AvatarShape | circle |
| spacing | Overlap gap. A number is suffixed with `rpx`; a string is used as-is | `number \| string` | `-16` |
| border-color | Border color | string | bg |
| border-width | Border width | string | 4rpx |
| overflow-bg-color | Overflow bg | `string` | tips |
| overflow-text-color | Overflow badge text color | `string` | dark-text |
| custom-class | Class | string | empty |

### AvatarGroupItem

Each item is passed through to SeeAvatar.

| Field | Description | Type | Default |
|-------|-------------|------|---------|
| src | Image URL. The image is shown when `src` is set and the image has not failed to load | `string` | — |
| text | Text shown when there is no image, or the image failed to load. Leading and trailing whitespace is trimmed; if the text contains a Chinese character, only the last character is shown, otherwise the first two characters are shown in uppercase | `string` | — |
| icon | Icon shown when there is no image and no text (Unicode / image path). When omitted, the Avatar default icon `👤` is used | `string` | — |
| bgColor | Background color. The background is transparent while an image is shown and has not failed to load | `string` | — |
| color | Text or icon color | `string` | — |

### Events

| Event | Description | Callback args |
|------|------|------|
| on-click | Item index or -1 for overflow | `(index: number, item: AvatarGroupItem \| null)` |

### Slots

| Slot | Description |
|------|-------------|
| default | Custom stacked content |
