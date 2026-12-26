---
layout: doc
outline: deep
title: TreeSelect
titleTemplate: SeeYouUI - TreeSelect
description: SeeYouUI SeeTreeSelect component
iframeSrc: /pages/seeTreeSelect/index
---

# TreeSelect

> Category picker with left nav and right options. Supports single/multiple select, badges, and disabled items.

## Platform Support

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## Examples

### Basic

```html:line-numbers {}
<see-tree-select v-model="activeId" v-model:main-active-index="mainIndex" :items="items" />
```

```ts:line-numbers {}
const activeId = ref(1)
const mainIndex = ref(0)
const items = [
  {
    title: 'Zhejiang',
    children: [
      { id: 1, title: 'Hangzhou' },
      { id: 2, title: 'Wenzhou' }
    ]
  },
  {
    title: 'Jiangsu',
    children: [{ id: 5, title: 'Nanjing' }]
  }
]
```

### Multiple

Bind the category index to `v-model:main-active-index` and the selected IDs to `v-model`. Switching categories preserves your selections.

```html:line-numbers {}
<template>
  <see-tree-select v-model="activeIds" v-model:main-active-index="mainIndex" :items="items" is-multiple :max="2" />
  <text>Selected {{ activeIds.length }} / 2</text>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const mainIndex = ref(0)
const activeIds = ref<Array<string | number>>(['1'])
const items = [
  {
    title: 'Zhejiang',
    children: [
      { id: 1, title: 'Hangzhou' },
      { id: 2, title: 'Wenzhou', isDisabled: true },
      { id: '01', title: 'Ningbo' }
    ]
  },
  { title: 'Jiangsu', children: [{ id: 5, title: 'Nanjing' }] }
]
</script>
```

The initial value `'1'` selects Hangzhou. Wenzhou is disabled. Switch to Jiangsu and select Nanjing to get `['1', 5]`. To add Ningbo, deselect a city first.

- Use unique IDs across categories. IDs match by their string representation, so `1` and `'1'` match, while `'01'` is distinct. Adding an ID preserves its type. Deselecting an option removes every matching entry.
- `max` counts all entries in the array. At the limit, trying to add another option emits only `on-click-item` with the original array as its second argument.

## Keyboard and selection rules

- The right-hand `listbox` sets `aria-multiselectable` to `true` in multiple mode. Tab focuses the first selected option that is enabled in the current category. If none qualifies, it focuses the first enabled option. If all options are disabled, Tab skips the list.
- On H5, arrow keys move focus among enabled options and wrap at either end. Home and End move to the first and last enabled options. These keys leave the selection unchanged.
- On H5, Enter or Space selects the focused option in single mode and toggles it in multiple mode. Space prevents page scrolling. Holding either key does not repeat the action.
- Clicks and keyboard events after unmount have no effect.

## API

### Props

| Prop | Description | Type | Default |
|------|------|------|--------|
| model-value / v-model | One ID in single mode or an array of IDs in multiple mode. In single mode, only the first entry of an array is used | `string \| number \| Array<string \| number>` | - |
| main-active-index / v-model:main-active-index | Active nav index. The right-side content uses this index clamped between 0 and the last item, or 0 when items is empty. An out-of-range value is not written back to the binding. `NaN` or a non-finite value is treated as 0, and a fractional index is floored | `number` | `0` |
| items | Category data. `null` or a non-array renders no navigation and no options. A `null` or non-object category is shown as a disabled placeholder, so later indexes stay the same. Non-array `children` are treated as empty, and `null` or non-object options are hidden | `TreeSelectItem[]` | `[]` |
| is-multiple | Multiple select | `boolean` | `false` |
| max | Max selections (0 = unlimited) | `number` | `0` |
| height | Height | `string` | `'600rpx'` |
| sidebar-width | Sidebar width | `string` | `'180rpx'` |
| active-color | Active color | `string` | `''` |

### TreeSelectItem

| Field | Description | Type |
|-------|-------------|------|
| title | Left navigation label | `string` |
| children | Right-side selectable items | `TreeSelectChild[]` |
| isDisabled | Disable this navigation item | `boolean` |
| badge / dot | Badge text / red dot indicator | `string \| number` / `boolean` |

### TreeSelectChild

| Field | Description | Type |
|-------|-------------|------|
| id | Unique option ID | `string \| number` |
| title | Option label | `string` |
| isDisabled | Disable this option | `boolean` |

### Events

| Event | Description | Params |
|------|------|--------|
| update:modelValue | `v-model` update. Multiple mode emits the selected id array; single mode emits the item `id` | `(value: string \| number \| Array<string \| number>)` |
| update:mainActiveIndex | `v-model:main-active-index` update. Emitted when the left navigation changes | `(index: number)` |
| on-click-nav | Nav clicked | `(index, item)` |
| on-click-item | The second argument is always an array. In single mode it contains the selected ID | `(child, activeIds)` |
| on-change | Receives one ID in single mode or the array of selected IDs in multiple mode | `(value)` |
