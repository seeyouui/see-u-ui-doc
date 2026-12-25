---
layout: doc
outline: deep
title: Highlight 文本高亮
titleTemplate: SeeYouUI - Highlight 文本高亮
description: SeeYouUI SeeHighlight
iframeSrc: /pages/seeHighlight/index
---

# Highlight 文本高亮

> 按关键词高亮文本片段，支持多关键词、大小写、自动转义与自定义高亮样式。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     OK     |  OK  |   OK   |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-highlight source-string="欢迎使用 SeeYouUI 组件库" keywords="SeeYouUI" />
```

### 多关键词

```html:line-numbers {}
<see-highlight source-string="Vue3 + TypeScript + uni-app" :keywords="[\'Vue3\', \'uni-app\']" />
```

### 区分大小写

```html:line-numbers {}
<see-highlight source-string="SeeYouUI / seeyouui" keywords="SeeYouUI" :is-case-sensitive="true" />
```

### 自定义样式

```html:line-numbers {}
<see-highlight source-string="关键词会被高亮" keywords="关键词" color="#fff" bg-color="#f9ae3d" />
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| source-string | 源文本 | string | empty |
| keywords | 关键词 | string / string[] | empty |
| is-case-sensitive | 区分大小写 | boolean | false |
| is-auto-escape | 自动转义正则特殊字符 | boolean | true | 为 false 时关键词按正则表达式匹配。正则无效时不高亮，原文原样显示 |
| color | 高亮颜色 | string | primary |
| bg-color | 高亮背景 | string | transparent |
| text-color | 未高亮文本色 | string | empty |
| highlight-class | 高亮 class | string | empty |
| unhighlight-class | 未高亮 class | string | empty |
| aria-label | 无障碍；为空时使用 sourceString，sourceString 也为空时使用「高亮文本」 | string | empty |

### Events

| 事件名 | 说明 | 回调参数 |
|------|------|------|
| on-click-highlight | 点击高亮片段 | `(payload: { text: string; index: number })` |

## 主题

默认高亮色为 `--see-highlight-mark-color`（回退 `--see-primary`）。
