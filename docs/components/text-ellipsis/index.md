---
layout: doc
outline: deep
title: TextEllipsis 文本省略
titleTemplate: SeeYouUI - TextEllipsis 文本省略
description: SeeYouUI 组件库 SeeTextEllipsis 文本省略
iframeSrc: /pages/seeTextEllipsis/index
---

# TextEllipsis 文本省略

> 对长文本按行数省略，支持展开/收起与首/中/尾省略位置，适合列表摘要、详情导读等场景。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 代码示例

```html:line-numbers {}
<see-text-ellipsis content="这是一段很长的文本，超出一行后会省略并显示展开按钮。" />
```

```html:line-numbers {}
<see-text-ellipsis :rows="3" content="多行文本示例……" expand-text="展开全部" collapse-text="收起" />
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| content | 文本内容 | string | '' |
| rows | 展示行数 | number | 1 |
| expand-text | 展开文案 | string | 展开 |
| collapse-text | 收起文案 | string | 收起 |
| dots | 省略号 | string | ... |
| position | 省略位置（多行仅 end） | start / middle / end | end |
| is-expandable | 是否可展开收起 | boolean | true |
| custom-class | 自定义 class | string | '' |

### Events

| 事件名 | 说明 |
|------|------|
| on-click-action | 点击操作按钮，参数为展开后状态 |
| on-expand | 展开 |
| on-collapse | 收起 |

### Methods

| 方法名 | 说明 |
|------|------|
| toggle | 切换展开/收起，可传入 boolean |
