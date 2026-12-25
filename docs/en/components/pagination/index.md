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

## Keyboard and page rules

- Previous, next, page, and page-size controls have button semantics. Disabled controls and the ellipsis are removed from the tab order, and the current page is marked with `aria-current="page"`.
- H5 only: Enter or Space activates previous, next, a page, or a page-size option, and prevents the default Space scroll. Repeated keydown events from a held key do not activate it again.
- While disabled, clicking a page does not change the page. Clicking the current page does not emit again. If the bound page is out of range, clicking the clamped current page corrects the value back into range.
- Previous and next move an out-of-range page back into range.
- Clicks and keyboard events after unmount have no effect.

## Props

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| modelValue | number | `1` | Current page. Floored and clamped to the range from 1 to the page count. 0, a negative value, or a value that cannot be converted to a finite number (such as NaN) is treated as page 1. Numeric strings are converted to numbers first |
| total | number | `0` | Total items. The page count is `ceil(total / pageSize)` and is at least 1; when `total` is 0, one page is still shown. A negative value, NaN, or a non-number is treated as 0. Numeric strings are converted to numbers first |
| pageSize | number | `10` | Items per page. 0, a negative value, or NaN falls back to the default 10. When the page size is changed from the size changer, the page is recalculated from the first item of the current page so that item stays on the new page, and it is clamped to the range from 1 to the new page count |
| mode | `'button' \| 'simple' \| 'number'` | `'number'` | Display mode. An unknown value is rendered as `number` mode |
| maxPages | number | `7` | Max visible page numbers. Floored; a value less than 1, NaN, or a non-number falls back to the default 7 |
| isShowTotal | boolean | `false` | Whether to show total |
| isShowSizeChanger | boolean | `false` | Whether to show page size selector |
| pageSizeOptions | number[] | `[10, 20, 50, 100]` | Page size options. A non-array renders no options; options less than 1 or not convertible to a finite number are ignored |
| prevText | string | `'‹'` | Previous page text |
| nextText | string | `'›'` | Next page text |
| isDisabled | boolean | `false` | Whether disabled |

## Events

| Event | Parameters | Description |
|-------|-----------|-------------|
| onChange | page, pageSize | Page or page size changed. The returned pageSize is the normalized page size |
| update:modelValue | value | v-model update |
