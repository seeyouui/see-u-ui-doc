---
layout: doc
outline: deep
title: LoadMore
titleTemplate: SeeYouUI - LoadMore
description: SeeYouUI SeeLoadMore
iframeSrc: /pages/seeLoadMore/index
---

# LoadMore

> List footer status bar with more / loading / finished / error states, custom copy, and optional dividers.

## Platform Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     OK     |  OK  |   OK   |

## Examples

### Basic

```html:line-numbers {}
<see-load-more :status="status" @on-load="onLoad" />
```

### All states

```html:line-numbers {}
<see-load-more status="more" />
<see-load-more status="loading" />
<see-load-more status="finished" />
<see-load-more status="error" />
```

### Dividers / finished dot

```html:line-numbers {}
<see-load-more status="finished" is-line />
<see-load-more status="finished" is-dot />
```

### Custom text

```html:line-numbers {}
<see-load-more status="more" more-text="Tap to load more" color="var(--see-primary)" />
```

## API

### Props

| Prop | Description | Type | Default |
|------|------|------|--------|
| status | Current status | `'more' \| 'loading' \| 'finished' \| 'error'` | `'more'` |
| more-text | Load-more label | string | i18n |
| loading-text | Loading label | string | i18n |
| finished-text | Finished label | string | i18n |
| error-text | Error label | string | i18n |
| color | Text/icon color | string | tips |
| font-size | Font size | string | `24rpx` |
| icon-size | Loading icon size | string | `32rpx` |
| loading-icon-type | Loading icon type | string | `spinner` |
| is-show-icon | Show loading icon | boolean | `true` |
| is-dot | Finished dot decoration | boolean | `false` |
| is-line | Side dividers | boolean | `false` |
| height | Height | string | `80rpx` |
| margin-top | Top margin | string | `0` |
| margin-bottom | Bottom margin | string | `0` |
| is-clickable | Clickable on more/error | boolean | `true` |
| aria-label | Accessibility label | string | empty |

### Events

| Event | Description | Callback args |
|------|------|------|
| on-load | Fired when tapping more or error retry | - |
| on-click | Fired on any tap with current status | `(status: LoadMoreStatus)` |

### Slots

| Name | Description |
|------|------|
| default | Custom text area |
| icon | Custom icon area |
