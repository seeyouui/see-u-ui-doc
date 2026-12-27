---
layout: doc
outline: deep
title: Highlight
titleTemplate: SeeYouUI - Highlight
description: SeeYouUI SeeHighlight
iframeSrc: /pages/seeHighlight/index
---

# Highlight

> Highlight keywords in a string. Supports multi-keyword, case sensitivity, auto-escape, and custom styles.

## Compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     OK     |  OK  |   OK   |

## Examples

### Basic

```html:line-numbers {}
<see-highlight source-string="Welcome to SeeYouUI" keywords="SeeYouUI" />
```

### Multiple keywords

```html:line-numbers {}
<see-highlight source-string="Vue3 + TypeScript + uni-app" :keywords="['Vue3', 'uni-app']" />
```

When the text changes often, pass the same keyword array until the search terms change. If two keywords match at the same position, the first one in the array wins. The `onClickHighlight` event returns the matched text and its zero-based match index.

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

### Case sensitive

```html:line-numbers {}
<see-highlight source-string="SeeYouUI / seeyouui" keywords="SeeYouUI" :is-case-sensitive="true" />
```

### Custom style

```html:line-numbers {}
<see-highlight source-string="Keywords are highlighted" keywords="Keywords" color="#fff" bg-color="#f9ae3d" />
```

## API

### Props

| Prop | Desc | Type | Default |
|------|------|------|--------|
| source-string | source text | string | empty |
| keywords | keywords | string / string[] | empty |
| is-case-sensitive | case sensitive | boolean | false |
| is-auto-escape | escape regex specials | boolean | true |
| color | highlight color | string | primary |
| bg-color | highlight background | string | transparent |
| text-color | plain text color | string | empty |
| highlight-class | highlight class | string | empty |
| unhighlight-class | plain class | string | empty |
| aria-label | a11y. Empty falls back to sourceString, then the fixed Chinese string `高亮文本` when sourceString is also empty | string | empty |

With `is-auto-escape` disabled, expressions split the text. Only pieces equal to a keyword under the configured case rules are highlighted. An invalid expression leaves the text unmarked.

### Events

| Event | Description | Callback args |
|------|------|------|
| on-click-highlight | highlight segment clicked | `(payload: { text: string; index: number })` |

## Theming

Default mark color is `--see-highlight-mark-color` (falls back to `--see-primary`).
