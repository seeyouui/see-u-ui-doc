---
layout: doc
outline: deep
title: ProductCard 商品卡片
titleTemplate: SeeYouUI - ProductCard 商品卡片
description: SeeYouUI 组件库 SeeProductCard 商品卡片组件
iframeSrc: /pages/seeProductCard/index
---

# ProductCard 商品卡片

> 商品信息卡片：缩略图、标题、描述、标签、价格/原价与数量，适合订单与商品列表。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-product-card
  title="SeeYouUI 周边 T 恤"
  desc="纯棉 / 多色可选"
  thumb="https://www.seeuui.cn/logo.png"
  :price="89"
  :origin-price="129"
  :num="2"
  :tags="['包邮', '热销']"
  @on-click="onClick"
/>
```


### 联动 Sku

点击商品卡打开规格弹层，选完后回写价格 / 缩略图 / 规格文案：

```html:line-numbers {}
<see-product-card
  :title="goods.title"
  :desc="skuDesc"
  :thumb="displayThumb"
  :price="displayPrice"
  :origin-price="displayOrigin"
  :num="num"
  :tags="goods.tags"
  @on-click="showSku = true"
/>

<see-sku
  v-model:show="showSku"
  v-model="selected"
  v-model:num="num"
  :goods="skuGoods"
  :sku-tree="skuTree"
  :sku-list="skuList"
  @on-add-cart="onAddCart"
  @on-buy="onBuy"
/>
```

### 只读 / 自定义货币

```html:line-numbers {}
<see-product-card
  title="只读展示卡"
  :price="59"
  currency="$"
  :num="3"
  :is-clickable="false"
/>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| title | 标题 | `string` | `''` |
| desc | 描述 | `string` | `''` |
| thumb | 缩略图 | `string` | `''` |
| price | 价格 | `string \| number` | `''` |
| origin-price | 划线原价 | `string \| number` | `''` |
| num | 数量（数字自动加 x 前缀） | `string \| number` | `''` |
| currency | 货币符号 | `string` | `'¥'` |
| tags | 标签 | `string[]` | `[]` |
| is-lazy-load | 缩略图懒加载 | `boolean` | `true` |
| thumb-radius | 缩略图圆角 | `string` | `'12rpx'` |
| is-clickable | 是否可点击 | `boolean` | `true` |

### Events

| 事件名 | 说明 |
|------|------|
| on-click | 点击卡片 |
| on-click-thumb | 点击缩略图 |

### Slots

| 名称 | 说明 |
|------|------|
| thumb / title / desc / tags / price / num | 对应区域 |
| footer / bottom | 底部扩展 |
