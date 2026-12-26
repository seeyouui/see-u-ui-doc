---
layout: doc
outline: deep
title: Sku 商品规格
titleTemplate: SeeYouUI - Sku 商品规格
description: SeeYouUI 组件库 SeeSku 商品规格组件
iframeSrc: /pages/seeSku/index
---

# Sku 商品规格

> 商品 SKU 选择弹层：规格树、库存联动、数量步进、加入购物车 / 立即购买。基于 SeePopup + SeeNumberBox。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 代码示例

### 基础用法

选项能否点击取决于是否存在符合该选项及其他已选规格的有货 SKU。当前 Git 版在仅修改购买数量时复用可选结果，库存或已选规格发生响应式变化后重新计算。

```html:line-numbers {}
<see-sku
  v-model:show="show"
  v-model="selected"
  v-model:num="num"
  :goods="goods"
  :sku-tree="skuTree"
  :sku-list="skuList"
  @on-buy="onBuy"
  @on-add-cart="onAddCart"
/>
```

```ts:line-numbers {}
const show = ref(false)
const selected = ref<(string | number | null)[]>([])
const num = ref(1)

const goods = {
  title: 'SeeYouUI 周边 T 恤',
  picture: 'https://www.seeuui.cn/logo.png',
  price: 89,
  originPrice: 129
}

const skuTree = [
  {
    name: '颜色',
    key: 'color',
    values: [
      { id: 'c1', name: '白色', imgUrl: 'https://www.seeuui.cn/logo.png' },
      { id: 'c2', name: '黑色' }
    ]
  },
  {
    name: '尺码',
    key: 'size',
    values: [
      { id: 's1', name: 'S' },
      { id: 's2', name: 'M' },
      { id: 's3', name: 'L' }
    ]
  }
]

const skuList = [
  { id: 1, price: 89, stock: 12, specs: { color: 'c1', size: 's1' } },
  { id: 2, price: 89, stock: 0, specs: { color: 'c1', size: 's2' } },
  { id: 3, price: 99, stock: 5, specs: { color: 'c1', size: 's3' } }
]
```


### 设置限购并隐藏购物车按钮

```html:line-numbers {}
<see-sku
  v-model:show="show"
  v-model:num="num"
  :goods="goods"
  :sku-tree="skuTree"
  :sku-list="skuList"
  :quota="3"
  :is-show-add-cart="false"
  @on-buy="onBuy"
/>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| show / v-model:show | 是否显示 | `boolean` | `false` |
| goods | 商品信息。为 `null` 或非对象时按空对象处理 | `SeeSkuGoods` | `{}` |
| sku-tree | 规格树。为 `null` 或非数组时按空列表处理；`null` 或非对象的规格与规格值会被忽略；`values` 不是数组时按空列表处理 | `SeeSkuTreeItem[]` | `[]` |
| sku-list | SKU 列表。为 `null` 或非数组时按空列表处理；`null` 或非对象的项，以及 `specs` 为 `null` 或非对象的项会被忽略 | `SeeSkuListItem[]` | `[]` |
| model-value / v-model | 已选规格值 id（按 tree 顺序）。不是数组时视为未选择 | `Array<string \| number \| null>` | `[]` |
| num / v-model:num | 购买数量。为 `NaN`、无穷大、0、负数或 `null` 时回退为起售数量；小数向下取整；匹配到 SKU 后会限制在库存或限购上限内 | `number` | `1` |
| start-sale-num | 起售数量。为 `NaN`、无穷大、负数或 0 时回退为 1；小数向下取整 | `number` | `1` |
| quota | 限购（0 不限，仍受库存约束）。大于 0 时，数量上限为库存与限购中的较小值；否则数量上限为库存。数量上限不会低于起售数量，因此库存或限购低于起售数量时，上限仍为起售数量。未选中完整规格时库存按 0 计算 | `number` | `0` |
| currency | 货币符号 | `string` | `'¥'` |
| add-cart-text | 加入购物车文案 | `string` | `'加入购物车'` |
| buy-text | 立即购买文案 | `string` | `'立即购买'` |
| is-show-add-cart | 是否显示加入购物车 | `boolean` | `true` |
| is-show-buy | 是否显示立即购买 | `boolean` | `true` |
| is-hide-soldout | 兼容选项。当前实现下，此项取两个值时都保留无库存的规格值并禁用它们。 | `boolean` | `false` |
| is-round | 弹层圆角 | `boolean` | `true` |
| is-safe-area | 底部安全区 | `boolean` | `true` |
| z-index | 层级 | `number` | `1000` |
| duration | 动画时长 ms | `number` | `300` |
| aria-label | 无障碍标签 | `string` | `'商品规格'` |

### SeeSkuGoods

| 字段 | 说明 | 类型 |
|------|------|------|
| title | 标题 | `string` |
| picture | 默认图 | `string` |
| price | 默认价 | `number` |
| originPrice | 原价 | `number` |

### SeeSkuTreeItem / SeeSkuTreeValue

| 字段 | 说明 |
|------|------|
| name / key | 规格名；key 用于匹配 list.specs |
| values[].id / name / imgUrl | 规格值 |
| values[].isDisabled | 强制禁用 |

### SeeSkuListItem

| 字段 | 说明 |
|------|------|
| id | SKU id |
| price / stock | 售价与库存 |
| specs | 按 tree 顺序的 id 数组，或 `key → id` 对象 |
| originPrice / picture | 可选 |

### SeeSkuSelectedDetail

| 字段 | 说明 |
|------|------|
| selected | 当前已选规格值 id，按 `skuTree` 顺序排列；未选的规格为 `null` |
| sku | 匹配到的 `SeeSkuListItem`；没有完整匹配时为 `null` |
| goods | 传入的 `goods` 商品信息 |
| num | 当前购买数量 |
| isComplete | 是否匹配到完整 SKU。仅当 `skuTree` 非空、每个规格都已选择，并且 `skuList` 中存在对应项时为 `true` |

### Events

| 事件名 | 说明 | 回调参数 |
|------|------|--------|
| on-select | 规格变化 | `SeeSkuSelectedDetail` |
| on-add-cart | 加入购物车 | `SeeSkuSelectedDetail` |
| on-buy | 立即购买 | `SeeSkuSelectedDetail` |
| on-open / on-close | 打开 / 关闭 | - |
| on-overlimit | 数量越界 | `'min' \| 'max'` |
| update:show / update:modelValue / update:num | 双向绑定 | - |

### Slots

| 名称 | 说明 | 作用域 |
|------|------|--------|
| default | 规格区额外内容 | `{ selected, sku, num }` |

## 键盘操作

关闭按钮和可用的规格选项可以聚焦。禁用的规格选项，以及当前不可用的加入购物车和立即购买按钮，`tabindex` 为 `-1`，不进入 Tab 顺序。

H5 上，聚焦后按 Enter 或 Space 可以选择规格、关闭弹层、加入购物车或立即购买，并阻止 Space 滚动页面；重复的 keydown 会被忽略。
