---
layout: doc
outline: deep
title: Pagination
titleTemplate: SeeYouUI - Pagination
description: SeeYouUI component library seePagination component
iframeSrc: /pages/seePagination/index
---

# Pagination

Pagination navigation component. Supports three modes: button (button + page number), simple (prev/next + text), number (full page numbers + ellipsis).

## Basic Usage

```vue
<template>
  <see-pagination v-model="page" :total="200" :page-size="10" />
</template>

<script setup>
import { ref } from 'vue'
const page = ref(1)
</script>
```

## Button Mode

```vue
<template>
  <see-pagination v-model="page" :total="100" mode="button" />
</template>
```

## Simple Mode

```vue
<template>
  <see-pagination v-model="page" :total="100" mode="simple" />
</template>
```


## Page size options

Set `is-show-size-changer` to show tappable page-size options. Selection emits `onChange(page, pageSize)`:

```vue
<template>
  <see-pagination
    v-model="page"
    :total="200"
    :page-size="pageSize"
    :is-show-size-changer="true"
    :page-size-options="[10, 20, 50]"
    @on-change="(p, s) => { page = p; pageSize = s }"
  />
</template>
```

## Disabled and max visible pages

```vue
<template>
  <see-pagination v-model="page" :total="500" :page-size="10" :max-pages="5" />
  <see-pagination v-model="page" :total="100" :is-disabled="true" />
</template>
```

## Props

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| modelValue | number | `1` | Current page number |
| total | number | `0` | Total items. The page count is `ceil(total / pageSize)` and is at least 1; when `total` is 0, one page is still shown |
| pageSize | number | `10` | Items per page. When the page size is changed from the size changer, the page is recalculated from the first item of the current page so that item stays on the new page, and the page is at least 1 |
| mode | `'button' \| 'simple' \| 'number'` | `'number'` | Display mode |
| maxPages | number | `7` | Max visible page numbers |
| isShowTotal | boolean | `false` | Whether to show total |
| isShowSizeChanger | boolean | `false` | Whether to show page size selector |
| pageSizeOptions | number[] | `[10, 20, 50, 100]` | Page size options |
| prevText | string | `'‹'` | Previous page text |
| nextText | string | `'›'` | Next page text |
| isDisabled | boolean | `false` | Whether disabled |

## Events

| Event | Parameters | Description |
|-------|-----------|-------------|
| onChange | page, pageSize | Page change |
| update:modelValue | value | v-model update |
