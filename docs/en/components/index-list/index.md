---
layout: doc
outline: deep
title: IndexList
titleTemplate: SeeYouUI - IndexList
description: SeeYouUI IndexList indexed contact-style list
iframeSrc: /pages/seeIndexList/index
---

# IndexList

A-Z indexed list with grouped data, side index bar, sticky group headers, and optional search.

## Basic usage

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
  console.log('selected:', item)
}
</script>
```

## With search

```vue
<template>
  <see-index-list :data="data" :is-show-search="true" />
</template>
```

## Virtual contact lists

Use `is-virtual` for long lists. Supply `name` and `index` for each record. To group by pinyin initial, compute it in advance and use `index-key="firstLetter"`. Search filters all records by name.

Set an explicit viewport height. This example uses 400 px, with 28 px group headers and 44 px rows. With search inactive, renaming one contact only updates the visible window. The `onSelect` event carries the selected record.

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

## Sticky offset

Use `stickyOffsetTop` (px) when a custom navbar should sit above sticky headers.

```vue
<template>
  <see-index-list :data="data" :sticky-offset-top="44" height="400px" />
</template>
```

## Accessibility

- Root `role="region"` (`ariaLabel` override)
- Side index `role="navigation"` (`ariaNavLabel`); active index has `aria-current`
- Groups `role="group"`; row and index items are `role="button"`
- Empty state `role="status"` + `aria-live="polite"`; bubble `aria-live="assertive"`

## IndexListItem

| Prop | Type | Description |
|------|------|-------------|
| index | string | Index key (A, B, C, …) |
| name | string | Display name |
| pinyin | string | Optional pinyin |
| firstLetter | string | Optional first letter |

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| data | IndexListItem[] | `[]` | Data list |
| indexList | string[] | `[]` | Custom index keys |
| indexKey | string | `'index'` | Index field name |
| isPinyin | boolean | `false` | Enable pinyin index. The current implementation does not read this prop; the index still comes from the `indexKey` field and is not generated from pinyin |
| isShowSearch | boolean | `false` | Show search box |
| isStickyHeader | boolean | `true` | Sticky group headers |
| stickyOffsetTop | number | `0` | Sticky top offset (px) |
| height | string \| number | `'100%'` | List height. When isVirtual is on, this sets the visible window: a number is treated as px; a string is parsed only when it ends with px, and a result that is not a finite number greater than 0 uses 600; any other string, such as `100%` or rpx, also uses 600 |
| isVirtual | boolean | `false` | Enable virtual window (default off; sticky uses floating header, index nav uses scrollTop) |
| ariaLabel | string | `''` | Root region label. Empty falls back to the fixed Chinese string `索引列表` |
| ariaNavLabel | string | `''` | Side navigation label. Empty falls back to the fixed Chinese string `索引导航` |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| onSelect | item | Item selected |
| onIndexChange | index | Active index changed |
