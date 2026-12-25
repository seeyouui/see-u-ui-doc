---
layout: doc
outline: deep
title: Waterfall 瀑布流
titleTemplate: SeeYouUI - Waterfall 瀑布流
description: SeeYouUI 组件库 SeeWaterfall 瀑布流组件
iframeSrc: /pages/seeWaterfall/index
---

# Waterfall 瀑布流

> 瀑布流/砌体布局组件，支持多列不均匀排列，常用于图片列表、商品展示等场景。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-waterfall :list="list" />
```

### 3 列瀑布流

```html:line-numbers {}
<see-waterfall :list="list" :columns="3" gap="12rpx" />
```

### 自定义项插槽

```html:line-numbers {}
<see-waterfall :list="list">
  <template #item="{ item }">
    <view class="custom-item">
      <image :src="item.image" mode="widthFix" />
      <text>{{ item.title }}</text>
    </view>
  </template>
</see-waterfall>
```

### 最短列分列

- distribute=shortest 按累计高度放入当前最短列。
- 未提供 height 时使用 estimateHeight（默认 200）。

```html
<see-waterfall :list="list" distribute="shortest" :estimate-height="200" />
```

### 加载更多

```html:line-numbers {}
<see-waterfall :list="list" has-more @on-load-more="onLoadMore" />
```

无法创建交叉观察器（平台不支持或创建失败）时不会抛出异常，也不会自动触发 `onLoadMore`；仍可通过暴露方法 `resetLoading` 由外部继续驱动加载。

## API

### Props

| 参数 | 说明 | 类型 | 默认值 | 可选值 |
|------|------|------|--------|--------|
| list | 瀑布流数据。不是数组时按空数组处理 | `WaterfallItem[]` | `[]` | - |
| columns | 列数。`0` 或小于 1 时按 1 列处理；小数向下取整；`NaN`、`Infinity` 等非法值回退为 2 列 | `number` | `2` | - |
| gap | 列间距 | `string` | `'16rpx'` | CSS 间距值 |
| hasMore | 是否显示加载更多 | `boolean` | `false` | true / false |
| distribute | 分列策略 | `index / shortest` | `index` | index / shortest |
| estimateHeight | shortest 估算高度（rpx） | `number` | `200` | - |

### WaterfallItem

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| id | 唯一标识 | `string \| number` | - |
| image | 图片 URL | `string` | - |
| title | 标题 | `string` | - |
| height | 高度（用于预分配空间，单位 rpx） | `number` | - |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| onLoadMore | 加载更多时触发 | - |
| onClick | 点击项时触发（index 为 list 全局下标） | `(item: WaterfallItem, index: number)` |

### Slots

| 名称 | 说明 | 作用域 |
|------|------|--------|
| item | 自定义每一项 | `{ item, index }` |
| footer | 自定义底部加载区域 | - |

### Expose

| 方法 | 说明 |
|------|------|
| resetLoading | 手动重置加载防抖 |
