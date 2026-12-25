---
layout: doc
outline: deep
title: LoadMore 加载更多
titleTemplate: SeeYouUI - LoadMore 加载更多
description: SeeYouUI SeeLoadMore
iframeSrc: /pages/seeLoadMore/index
---

# LoadMore 加载更多

> 列表底部加载状态条，支持 more / loading / finished / error 四态、自定义文案与分割线，适合搭配自定义滚动列表使用。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     OK     |  OK  |   OK   |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-load-more :status="status" @on-load="onLoad" />
```

### 四态

```html:line-numbers {}
<see-load-more status="more" />
<see-load-more status="loading" />
<see-load-more status="finished" />
<see-load-more status="error" />
```

### 分割线 / 点状完成态

```html:line-numbers {}
<see-load-more status="finished" is-line />
<see-load-more status="finished" is-dot />
```

### 自定义文案

```html:line-numbers {}
<see-load-more status="more" more-text="点我继续加载" color="var(--see-primary)" />
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| status | 状态 | `'more' \| 'loading' \| 'finished' \| 'error'` | `'more'` |
| more-text | 加载更多文案 | string | i18n |
| loading-text | 加载中文案 | string | i18n |
| finished-text | 没有更多文案 | string | i18n |
| error-text | 失败文案 | string | i18n |
| color | 文字/图标颜色 | string | tips |
| font-size | 字号 | string | `24rpx` |
| icon-size | 加载图标尺寸 | string | `32rpx` |
| loading-icon-type | 加载图标类型 | string | `spinner` |
| is-show-icon | 加载中显示图标 | boolean | `true` |
| is-dot | 完成态点状装饰 | boolean | `false` |
| is-line | 左右分割线 | boolean | `false` |
| height | 高度 | string | `80rpx` |
| margin-top | 上边距 | string | `0` |
| margin-bottom | 下边距 | string | `0` |
| is-clickable | more/error 可点击 | boolean | `true` |
| aria-label | 无障碍 | string | empty |

### Events

| 事件名 | 说明 | 回调参数 |
|------|------|------|
| on-load | 点击加载更多或失败重试 | - |
| on-click | 任意点击，回调当前 status | `(status: LoadMoreStatus)` |

### Slots

| 名称 | 说明 |
|------|------|
| default | 自定义文案区 |
| icon | 自定义图标区 |
