---
layout: doc
outline: deep
title: Curtain
titleTemplate: SeeYouUI - Curtain
description: SeeYouUI SeeCurtain announcement curtain
iframeSrc: /pages/seeCurtain/index
---

# Curtain

Promo / announcement curtain: centered image or custom content, configurable close position, optional overlay close and link jump.

## Platform support

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     OK     |  OK  |   OK   |

## Examples

### Basic
```html:line-numbers {}
<see-curtain v-model:show="show" src="https://www.seeuui.cn/logo.png" />
```

### Close position

```html:line-numbers {}
<see-curtain
  v-model:show="show"
  src="https://www.seeuui.cn/logo.png"
  close-position="top-right"
/>
```

### Close on overlay

```html:line-numbers {}
<see-curtain
  v-model:show="show"
  src="https://www.seeuui.cn/logo.png"
  close-position="inset"
  is-close-on-click-overlay
/>
```

### Custom content

```html:line-numbers {}
<see-curtain v-model:show="show" close-position="bottom">
  <view class="custom">Custom promo</view>
</see-curtain>
```

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| show | Visibility (v-model:show) | boolean | false |
| src | Image URL (or default slot) | string | empty |
| width | Content width | string | 560rpx |
| mode | Image mode | string | widthFix |
| radius | Image radius | string | 16rpx |
| to | Click link | string | empty |
| close-position | Close button position | inset / top / bottom / corners | bottom |
| is-show-close-btn | Show close button | boolean | true |
| is-close-on-click-overlay | Close on overlay | boolean | false |
| is-close-on-click-image | Close on image | boolean | false |
| is-lock-scroll | Lock background scroll | boolean | true |
| overlay-background | Overlay color | string | overlay token |
| z-index | z-index | number | 2000 |
| duration | Animation ms | number | 300 |
| close-aria-label | Close a11y label (zh-CN: 关闭) | string | (zh-CN) |
| aria-label | Dialog a11y label (zh-CN: 活动弹窗) | string | (zh-CN) |

### Events

| Event | Description | Params |
|-------|-------------|--------|
| update:show | Visibility change | (value: boolean) |
| on-open | Opened | - |
| on-close | Closed | - |
| on-click | Content click | - |
| on-click-close | Close button click | - |
| on-load | Image loaded | event |
| on-error | Image error | event |

### Slots

| Name | Description |
|------|-------------|
| default | Custom content |
| close | Custom close button |

## Accessibility

Root uses role=dialog and aria-modal=true; close button has aria-label.

## Link platform notes

When content is clicked and `to` is set:

- A link starting with `http://` or `https://`: App opens it with `plus.runtime.openURL`; H5 opens it with `window.open`; mini programs copy the link with `uni.setClipboardData` and show the toast `链接已复制`.
- Any other value is treated as an in-app path and passed to `uni.navigateTo`.
