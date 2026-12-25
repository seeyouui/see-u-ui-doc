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
<see-highlight source-string="Vue3 + TypeScript + uni-app" :keywords="[\'Vue3\', \'uni-app\']" />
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
| is-auto-escape | escape regex specials | boolean | true | When false, keywords are matched as regular expressions. If the expression is invalid, nothing is highlighted and the source text is shown as-is |
| color | highlight color | string | primary |
| bg-color | highlight background | string | transparent |
| text-color | plain text color | string | empty |
| highlight-class | highlight class | string | empty |
| unhighlight-class | plain class | string | empty |
| aria-label | a11y. Empty falls back to sourceString, then the fixed Chinese string `高亮文本` when sourceString is also empty | string | empty |

### Events

| Event | Description | Callback args |
|------|------|------|
| on-click-highlight | highlight segment clicked | `(payload: { text: string; index: number })` |

## Theming

Default mark color is `--see-highlight-mark-color` (falls back to `--see-primary`).
