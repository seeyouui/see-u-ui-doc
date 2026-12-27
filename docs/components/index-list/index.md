---
layout: doc
outline: deep
title: IndexList 索引列表
titleTemplate: SeeYouUI - IndexList 索引列表
description: SeeYouUI 组件库 seeIndexList 索引列表组件
iframeSrc: /pages/seeIndexList/index
---

# IndexList 索引列表

A-Z 字母索引列表。支持数据分组、右侧索引导航条、分组标题吸顶、搜索过滤。

## 基础用法

```vue
<template>
  <see-index-list :data="data" @on-select="onSelect" />
</template>

<script setup>
const data = [
  { index: 'A', name: 'Alice' },
  { index: 'B', name: 'Bob' },
  { index: 'C', name: 'Charlie' }
]

const onSelect = (item) => {
  console.log('选中:', item)
}
</script>
```

## 带搜索框

```vue
<template>
  <see-index-list :data="data" :is-show-search="true" />
</template>
```

## 虚拟长列表

`is-virtual` 适用于长通讯录。每条记录提供 `name` 和分组字段 `index`。使用拼音首字母时，先计算该字段，再传入 `index-key="firstLetter"`。搜索会按名称筛选全部记录。

请给出明确的视口高度。下例为 400 px，虚拟分组标题高 28 px，每行高 44 px。关闭搜索时，修改一条记录的姓名只需更新可见窗口。点击 `onSelect` 返回对应的记录。

```vue
<template>
  <see-index-list :data="contacts" is-virtual :height="400" @on-select="onSelect" />
</template>

<script setup>
import { ref } from 'vue'

const contacts = ref(Array.from({ length: 10000 }, (_, id) => {
  const index = String.fromCharCode(65 + id % 26)
  return { id, index, name: index + ' ' + id }
}))
const onSelect = (item) => console.log(item.id)
</script>
```

## 吸顶偏移

自定义导航栏等场景可用 `stickyOffsetTop`（单位 px）让分组标题吸顶时下移。

```vue
<template>
  <see-index-list :data="data" :sticky-offset-top="44" height="400px" />
</template>
```

## 无障碍

- 根节点 `role="region"`，可通过 `ariaLabel` 自定义
- 右侧索引 `role="navigation"`，可通过 `ariaNavLabel` 自定义；当前索引带 `aria-current`
- 分组 `role="group"`，列表项与索引项为 `role="button"`
- 空状态 `role="status"` + `aria-live="polite"`；索引气泡 `aria-live="assertive"`

## IndexListItem

| 属性 | 类型 | 说明 |
|------|------|------|
| index | string | 索引值（如 A, B, C） |
| name | string | 显示名称 |
| pinyin | string | 拼音（可选） |
| firstLetter | string | 首字母（可选） |

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| data | IndexListItem[] | `[]` | 数据列表 |
| indexList | string[] | `[]` | 自定义索引列表 |
| indexKey | string | `'index'` | 索引字段名 |
| isPinyin | boolean | `false` | 是否启用拼音索引。当前实现不会读取该属性，索引仍取自 `indexKey` 字段，不会根据拼音生成 |
| isShowSearch | boolean | `false` | 是否显示搜索框 |
| isStickyHeader | boolean | `true` | 分组标题是否吸顶 |
| stickyOffsetTop | number | `0` | 吸顶偏移（px），用于避开自定义导航栏 |
| height | string \| number | `'100%'` | 列表高度。开启 isVirtual 后，用于计算可视窗口：数字按 px 计；字符串仅在以 px 结尾时解析，解析结果不是大于 0 的有限数字时按 600 处理；其他字符串（如 `100%`、rpx）也按 600 处理 |
| isVirtual | boolean | `false` | 是否启用虚拟滚动（默认关闭；开启后吸顶改为浮动标题，索引导航改 scrollTop） |
| ariaLabel | string | `''` | 根区域无障碍标签；为空时使用「索引列表」 |
| ariaNavLabel | string | `''` | 右侧索引导航无障碍标签；为空时使用「索引导航」 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| onSelect | item | 选中项 |
| onIndexChange | index | 索引变更 |
