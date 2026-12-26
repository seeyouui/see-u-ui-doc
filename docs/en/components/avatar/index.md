---
layout: doc
outline: deep
title: Avatar
titleTemplate: SeeYouUI - Avatar
description: SeeYouUI SeeAvatar
iframeSrc: /pages/seeAvatar/index
---

# Avatar

> User avatar with image, text initials, or icon placeholder.

## Platform Support

| App(vue) | App(nvue) | H5 | Mini |
| :---: | :---: | :---: | :---: |
| OK | OK | OK | OK |

## Examples

### Basic usage

```html:line-numbers {}
<see-avatar src="https://www.seeuui.cn/logo.png" />
<see-avatar text="AB" bg-color="#07c160" />
<see-avatar />
<see-avatar icon="★" />
```

In the current Git version, importing `SeeAvatar` alone also loads the fallback icon. If you omit both the image and text, the avatar displays `icon`.

### Size

```html:line-numbers {}
<see-avatar size="mini" src="https://www.seeuui.cn/logo.png" />
<see-avatar size="large" src="https://www.seeuui.cn/logo.png" />
<see-avatar :size="160" src="https://www.seeuui.cn/logo.png" />
```

### Shape

```html:line-numbers {}
<see-avatar shape="circle" src="https://www.seeuui.cn/logo.png" />
<see-avatar shape="round" src="https://www.seeuui.cn/logo.png" />
<see-avatar shape="square" src="https://www.seeuui.cn/logo.png" />
```

## API

### Props

| Prop | Description | Type | Default |
|------|------|------|--------|
| src | Image URL | string | empty |
| size | Preset large/normal/small/mini, or a number (rpx) / CSS length | AvatarSize | normal |
| shape | circle/square/round | AvatarShape | circle |
| fit | Image fit | AvatarFit | aspectFill |
| text | Text fallback. Leading and trailing whitespace is trimmed; if the text contains a Chinese character, only the last character is shown, otherwise the first two characters are shown in uppercase | string | empty |
| icon | Icon fallback. The icon size is derived from the avatar size: when the size contains `rpx`, it is about 0.35 / 2 of that number; otherwise it is about 0.45 of the number. The unit is px, and the size is at least 12. When the size cannot be parsed as a number, or the parsed number is 0, the icon size is 20px | string | user emoji |
| color | Color | string | #fff |
| bg-color | Background | string | primary |
| is-lazy-load | Lazy load | boolean | true |
| aria-label | A11y. Empty falls back to text; when text is also empty, the fixed Chinese string `头像` if src is set, otherwise `默认头像` | string | empty |
| custom-class | Class | string | empty |

### Events

| Event | Description |
|------|------|
| on-click | Clicked |
| on-load | Loaded |
| on-error | Failed |

### Slots

| Slot | Description |
|------|-------------|
| default | Custom avatar content |
