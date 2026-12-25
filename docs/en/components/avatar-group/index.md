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

```html:line-numbers {}
<see-avatar-group :max="3" :avatars="list" />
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

### Events

| Event | Description | Callback args |
|------|------|------|
| on-click | Item index or -1 for overflow | `(index: number, item: AvatarGroupItem \| null)` |

### Slots

| Slot | Description |
|------|-------------|
| default | Custom stacked content |
