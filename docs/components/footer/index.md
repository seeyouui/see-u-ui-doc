---
layout: doc
outline: deep
title: Footer 页脚
titleTemplate: SeeYouUI - Footer 页脚
description: SeeYouUI 组件库 seeFooter 页脚组件
iframeSrc: /pages/seeFooter/index
---

# Footer 页脚

页面底部页脚：链接列表、版权文案、补充说明；可固定底部并适配安全区。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-footer copyright="© 2026 SeeYouUI" />
</template>
```

## 链接与补充说明

```vue
<template>
  <see-footer
    copyright="© 2026 SeeYouUI"
    extra="粤ICP备00000000号"
    :links="[{ text: '文档', url: 'https://www.seeuui.cn' }, { text: '关于', url: '/pages/index/index' }]"
  />
</template>
```

## 固定底部

```vue
<template>
  <see-footer is-fixed copyright="© 2026 SeeYouUI" />
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| links | FooterLink[] | [] | 链接列表 |
| copyright | string | '' | 版权文案 |
| extra | string | '' | 补充说明 |
| separator | string | '|' | 链接分隔符 |
| isFixed | boolean | false | 是否固定底部 |
| isSafeArea | boolean | true | 是否适配安全区 |
| background | string | 'transparent' | 背景色 |
| textColor | string | 'var(--see-tips-color)' | 文字颜色 |
| ariaLabel | string | '' | 无障碍标签 |

## Events

| 事件 | 说明 |
|------|------|
| onClickLink | 点击链接，参数 (link, index) |

## Slots

| 名称 | 说明 |
|------|------|
| default | 自定义版权区 |
| links | 自定义链接区 |
| extra | 自定义补充区 |
| top / bottom | 上下扩展区 |
