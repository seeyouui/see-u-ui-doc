---
layout: doc
outline: deep
title: Tour 漫游式引导
titleTemplate: SeeYouUI - Tour 漫游式引导
description: SeeYouUI 组件库 SeeTour 漫游式引导
iframeSrc: /pages/seeTour/index
---

# Tour 漫游式引导

> 分步高亮引导，帮助用户了解页面功能。支持步骤列表、遮罩镂空、提示面板与上一步/下一步/跳过/完成。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 代码示例

```html:line-numbers {}
<see-tour v-model="show" :steps="[{ element: '#step1', content: '第一步说明' }]" />
```

```html:line-numbers {}
<see-tour v-model="show" v-model:current="current" :steps="steps" :is-click-mask-next="true" />
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| model-value | 是否显示（v-model） | boolean | false |
| steps | 步骤列表 | TourStep[] | [] |
| current | 当前步骤（v-model:current） | number | 0 |
| is-mask | 是否显示遮罩 | boolean | true |
| mask-color | 遮罩颜色 | string | rgba(0,0,0,0.55) |
| offset | 面板与高亮间距 | number | 12 |
| padding | 高亮内边距 | number | 8 |
| border-radius | 高亮圆角 | number | 8 |
| prev-text | 上一步文案 | string | 上一步 |
| next-text | 下一步文案 | string | 下一步 |
| skip-text | 跳过文案 | string | 跳过 |
| finish-text | 完成文案 | string | 完成 |
| is-click-mask-next | 点遮罩进入下一步 | boolean | false |
| is-show-buttons | 显示操作按钮 | boolean | true |
| z-index | 层级 | number | 1100 |
| custom-class | 自定义 class | string | '' |

### TourStep

| 参数 | 说明 | 类型 |
|------|------|------|
| element | 高亮选择器 | string |
| content | 说明文案 | string |
| padding | 覆盖高亮内边距 | number |
| offset | 覆盖面板间距 | number |
| placement | auto / top / bottom / left / right | string |

### Events

| 事件名 | 说明 |
|------|------|
| update:modelValue | 显隐变化 |
| update:current | 步骤变化 |
| on-change | 步骤变化 |
| on-prev / on-next | 上一步 / 下一步 |
| on-finish / on-skip | 完成 / 跳过 |

### Methods

| 方法名 | 说明 |
|------|------|
| next / prev / finish / skip | 控制引导 |

### Slots

| 名称 | 说明 |
|------|------|
| content | 自定义说明内容 |
