---
layout: doc
outline: deep
title: Curtain 幕帘
titleTemplate: SeeYouUI - Curtain 幕帘
description: SeeYouUI 组件库 seeCurtain 幕帘 / 活动弹窗组件
iframeSrc: /pages/seeCurtain/index
---

# Curtain 幕帘

活动/公告幕帘弹窗：居中展示图片或自定义内容，可配置关闭按钮位置、点击跳转与遮罩关闭，适合开屏活动与运营公告。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     OK     |  OK  |   OK   |

## 代码示例

### 基础用法
```html:line-numbers {}
<see-curtain v-model:show="show" src="https://www.seeuui.cn/logo.png" />
```

### 关闭按钮位置

```html:line-numbers {}
<see-curtain
  v-model:show="show"
  src="https://www.seeuui.cn/logo.png"
  close-position="top-right"
/>
```

### 点击遮罩关闭

```html:line-numbers {}
<see-curtain
  v-model:show="show"
  src="https://www.seeuui.cn/logo.png"
  close-position="inset"
  is-close-on-click-overlay
/>
```

### 自定义内容

```html:line-numbers {}
<see-curtain v-model:show="show" close-position="bottom">
  <view class="custom">自定义活动内容</view>
</see-curtain>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| show | 是否显示，支持 v-model:show | boolean | false |
| src | 图片地址（也可用默认插槽） | string | empty |
| width | 内容宽度 | string | 560rpx |
| mode | 图片裁剪模式 | string | widthFix |
| radius | 图片圆角 | string | 16rpx |
| to | 点击跳转链接 | string | empty |
| close-position | 关闭按钮位置 | inset / top / bottom / corners | bottom |
| is-show-close-btn | 是否显示关闭按钮 | boolean | true |
| is-close-on-click-overlay | 点击遮罩是否关闭 | boolean | false |
| is-close-on-click-image | 点击图片是否关闭 | boolean | false |
| is-lock-scroll | 是否锁定背景滚动 | boolean | true |
| overlay-background | 遮罩背景色 | string | overlay token |
| z-index | 层级 | number | 2000 |
| duration | 动画时长 ms | number | 300 |
| close-aria-label | 关闭按钮无障碍标签 | string | 关闭 |
| aria-label | 对话框无障碍标签 | string | 活动弹窗 |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:show | 显隐变化 | (value: boolean) |
| on-open | 打开时 | - |
| on-close | 关闭时 | - |
| on-click | 点击内容 | - |
| on-click-close | 点击关闭按钮 | - |
| on-load | 图片加载成功 | event |
| on-error | 图片加载失败 | event |

### Slots

| 名称 | 说明 |
|------|------|
| default | 自定义内容（替代图片） |
| close | 自定义关闭按钮 |

## 无障碍

根节点 role=dialog、aria-modal=true；关闭按钮带 aria-label。

## 跳转平台差异

点击内容时，如果设置了 `to`：

- 以 `http://` 或 `https://` 开头的链接：App 使用 `plus.runtime.openURL` 打开；H5 使用 `window.open` 打开；小程序改为 `uni.setClipboardData` 复制链接，并提示「链接已复制」。
- 其他值按站内路径处理，调用 `uni.navigateTo`。
