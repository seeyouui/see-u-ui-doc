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
<see-highlight source-string="Vue3 + TypeScript + uni-app" :keywords="['Vue3', 'uni-app']" />
```

如果文本经常更新，搜索词没有变化时可以复用同一个关键词数组。多个词在相同位置命中时，优先采用数组里靠前的词。`onClickHighlight` 返回命中的文本和从零开始的命中序号。

```vue
<template>
  <see-highlight :source-string="text" :keywords="keywords" @on-click-highlight="onMatch" />
</template>

<script setup>
import { ref } from 'vue'

const keywords = ['Vue 3', 'Vue', 'uni-app']
const text = ref('Vue 3 + uni-app')
const onMatch = ({ text, index }) => console.log(index, text)
</script>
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
| is-auto-escape | 自动转义正则特殊字符 | boolean | true |
| color | 高亮颜色 | string | primary |
| bg-color | 高亮背景 | string | transparent |
| text-color | 未高亮文本色 | string | empty |
| highlight-class | 高亮 class | string | empty |
| unhighlight-class | 未高亮 class | string | empty |
| aria-label | 无障碍；为空时使用 sourceString，sourceString 也为空时使用「高亮文本」 | string | empty |

关闭 `is-auto-escape` 后，组件按正则表达式切分文本。只有按当前大小写规则与关键词相等的片段才会高亮。表达式无效时原文照常显示。

### Events

| 事件名 | 说明 | 回调参数 |
|------|------|------|
| on-click-highlight | 点击高亮片段 | `(payload: { text: string; index: number })` |

## 主题

默认高亮色为 `--see-highlight-mark-color`（回退 `--see-primary`）。
