---
layout: doc
outline: deep
title: RollingText 翻滚文本
titleTemplate: SeeYouUI - RollingText 翻滚文本
description: SeeYouUI 组件库 SeeRollingText 翻滚文本
iframeSrc: /pages/seeRollingText/index
---

# RollingText 翻滚文本

> 数字/字符翻滚动画组件，适合金额跳动、统计展示与抽奖结果等场景，支持方向、停止顺序与手动 `start()`。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 代码示例

```html:line-numbers {}
<see-rolling-text :text="1234" :start-text="0" />
```

```html:line-numbers {}
<see-rolling-text text="8888" start-text="0000" direction="down" stop-order="rtl" />
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| text | 目标文案 | `string \| number` | `''` |
| start-text | 起始文案 | `string \| number` | `''` | 会按目标文案的长度对齐：为空时用 0 补齐到目标长度；短于目标时在左侧补 0；长于目标时只保留末尾与目标等长的部分 |
| duration | 时长 ms | `number` | `1000` |
| direction | 方向 | `'up' \| 'down'` | `up` |
| stop-order | 停止顺序 | `'ltr' \| 'rtl'` | `ltr` |
| height | 列高 rpx | `number` | `40` |
| auto-start | 自动开始 | `boolean` | `true` |
| color | 颜色 | `string` | `''` |
| font-size | 字号 rpx | `number` | `40` |
| font-weight | 字重 | `number \| string` | `600` |

### Events

| 事件名 | 说明 |
|------|------|
| on-finish | 动画结束 |

### Methods

| 方法名 | 说明 |
|------|------|
| start | 手动开始动画 |
