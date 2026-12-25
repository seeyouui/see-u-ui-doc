---
layout: doc
outline: deep
title: GoodsAction 商品导航
titleTemplate: SeeYouUI - GoodsAction 商品导航
description: SeeYouUI 组件库 SeeGoodsAction 商品导航
iframeSrc: /pages/seeGoodsAction/index
---

# GoodsAction 商品导航

> 用于商品详情页底部的操作栏。左侧放置图标按钮（客服/购物车等），右侧放置主操作按钮（加入购物车/立即购买），支持徽标、安全区与固定底部。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-goods-action>
  <see-goods-action-icon icon="💬" text="客服" @on-click="onChat" />
  <see-goods-action-icon icon="🛒" text="购物车" :badge="5" @on-click="onCart" />
  <see-goods-action-button type="warning" text="加入购物车" @on-click="onAdd" />
  <see-goods-action-button type="error" text="立即购买" @on-click="onBuy" />
</see-goods-action>
```

### 图标红点

```html:line-numbers {}
<see-goods-action>
  <see-goods-action-icon icon="⭐" text="收藏" is-dot @on-click="onFav" />
  <see-goods-action-button text="立即购买" @on-click="onBuy" />
</see-goods-action>
```

## API

### GoodsAction Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| is-fixed | 固定底部 | `boolean` | `true` |
| is-safe-area | 底部安全区 | `boolean` | `true` |
| z-index | 层级 | `number` | `100` |
| aria-label | 无障碍标签；为空时使用「商品导航」 | `string` | `''` |

### GoodsActionIcon Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| icon | 图标（emoji / 字符） | `string` | `''` |
| text | 文字 | `string` | `''` |
| color | 图标颜色 | `string` | `''` |
| badge | 徽标内容。转成数字后大于 99 时显示 `99+`；无法转成数字时按原内容显示 | `string \| number` | `''` |
| is-dot | 红点 | `boolean` | `false` |
| is-disabled | 禁用 | `boolean` | `false` |
| aria-label | 无障碍标签；为空时使用 text，text 也为空时使用「操作」 | `string` | `''` |

### GoodsActionButton Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| text | 按钮文字 | `string` | `''` |
| type | 按钮类型 | `'primary' \| 'success' \| 'warning' \| 'error' \| 'info'` | `primary` |
| color | 自定义颜色 | `string` | `''` |
| is-disabled | 禁用 | `boolean` | `false` |
| is-loading | 加载中 | `boolean` | `false` |
| aria-label | 无障碍标签；为空时使用 text，text 也为空时使用「操作按钮」 | `string` | `''` |

### Events

| 组件 | 事件名 | 说明 |
|------|------|------|
| GoodsActionIcon | on-click | 点击图标 |
| GoodsActionButton | on-click | 点击按钮 |

### Slots

| 组件 | 名称 | 说明 |
|------|------|------|
| GoodsAction | default | 图标与按钮 |
| GoodsActionIcon | icon | 自定义图标 |
| GoodsActionIcon | default | 自定义文字 |
| GoodsActionButton | default | 自定义按钮内容 |
