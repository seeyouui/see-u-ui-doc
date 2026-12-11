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

```html:line-numbers {}
<see-avatar src="https://www.seeuui.cn/logo.png" />
<see-avatar text="AB" />
<see-avatar />
```

## API

### Props

| Prop | Description | Type | Default |
|------|------|------|--------|
| src | Image URL | string | empty |
| size | Preset or custom | AvatarSize | normal |
| shape | circle/square/round | AvatarShape | circle |
| fit | Image fit | AvatarFit | aspectFill |
| text | Text fallback | string | empty |
| icon | Icon fallback | string | user emoji |
| color | Color | string | #fff |
| bg-color | Background | string | primary |
| is-lazy-load | Lazy load | boolean | true |
| aria-label | A11y | string | empty |
| custom-class | Class | string | empty |

### Events

| Event | Description |
|------|------|
| on-click | Clicked |
| on-load | Loaded |
| on-error | Failed |
