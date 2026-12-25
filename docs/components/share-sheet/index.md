---
layout: doc
outline: deep
title: ShareSheet 分享面板
titleTemplate: SeeYouUI - ShareSheet 分享面板
description: SeeYouUI 组件库 SeeShareSheet 分享面板组件
iframeSrc: /pages/seeShareSheet/index
---

# ShareSheet 分享面板

> 底部弹出的分享面板，以宫格展示分享渠道。支持一维/多行选项、取消按钮，基于 `see-popup`。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-share-sheet v-model:show="show" title="立即分享给好友" :options="options" @on-select="onSelect" />
```

```ts:line-numbers {}
const options = [
  { name: '微信', icon: '💬', value: 'wechat' },
  { name: '朋友圈', icon: '🌐', value: 'moments' },
  { name: '复制链接', icon: '🔗', value: 'link' }
]
```

### 多行选项

```html:line-numbers {}
<see-share-sheet v-model:show="show" :options="[row1, row2]" />
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| show / v-model:show | 是否显示 | `boolean` | `false` |
| title | 标题 | `string` | `''` |
| description | 描述 | `string` | `''` |
| options | 选项（一维或二维） | `ShareSheetOption[] \| ShareSheetOption[][]` | `[]` |
| cancel-text | 取消文字 | `string` | `'取消'` |
| is-show-cancel-btn | 是否显示取消 | `boolean` | `true` |
| column-num | 每行个数（一维时）。小于 1 时按 1 处理 | `number` | `4` |
| z-index | 层级 | `number` | `1001` |
| duration | 动画时长（ms） | `number` | `300` |
| is-close-on-click-overlay | 点击遮罩关闭 | `boolean` | `true` |
| is-round | 圆角 | `boolean` | `true` |
| is-safe-area | 安全区 | `boolean` | `true` |
| share | 默认原生分享内容 | `ShareSheetNativePayload` | - |

### Events

| 事件名 | 说明 | 回调参数 |
|------|------|--------|
| on-select | 选择选项 | `(option, index)` |
| on-share-success | 原生分享成功 | `(option, index)` |
| on-share-fail | 原生分享失败或不可用 | `(option, index, error?)` |
| on-cancel | 取消 | - |
| on-open / on-close | 打开/关闭 | - |
| update:show | `v-model:show` 更新 | `(value: boolean)` |
