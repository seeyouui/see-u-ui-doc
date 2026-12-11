---
layout: doc
outline: deep
title: Avatar 头像
titleTemplate: SeeYouUI - Avatar 头像
description: SeeYouUI SeeAvatar
iframeSrc: /pages/seeAvatar/index
---

# Avatar 头像

> 用户头像：图片 / 文字 / 图标占位

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     OK     |  OK  |   OK   |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-avatar src="https://www.seeuui.cn/logo.png" />
<see-avatar text="AB" bg-color="#07c160" />
<see-avatar />
```

### 尺寸

```html:line-numbers {}
<see-avatar size="mini" src="https://www.seeuui.cn/logo.png" />
<see-avatar size="large" src="https://www.seeuui.cn/logo.png" />
<see-avatar :size="160" src="https://www.seeuui.cn/logo.png" />
```

### 形状

```html:line-numbers {}
<see-avatar shape="circle" src="https://www.seeuui.cn/logo.png" />
<see-avatar shape="round" src="https://www.seeuui.cn/logo.png" />
<see-avatar shape="square" src="https://www.seeuui.cn/logo.png" />
```

## API

### Props

| Prop | Desc | Type | Default |
|------|------|------|--------|
| src | image url | string | empty |
| size | mini/small/normal/large or custom | AvatarSize | normal |
| shape | circle/square/round | AvatarShape | circle |
| fit | image fit | AvatarFit | aspectFill |
| text | text fallback | string | empty |
| icon | icon fallback | string | user emoji |
| color | text/icon color | string | #fff |
| bg-color | background | string | primary |
| is-lazy-load | lazy load | boolean | true |
| aria-label | a11y | string | empty |
| custom-class | class | string | empty |

### Events

| Event | Desc |
|------|------|
| on-click | click |
| on-load | image loaded |
| on-error | image failed |

### Slots

| Name | Desc |
|------|------|
| default | custom content |

