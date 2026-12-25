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

```html:line-numbers {}
<see-tree-select v-model="activeIds" :items="items" :is-multiple="true" :max="3" />
```

## Keyboard and selection rules

- The right-side options are a `listbox`, with `aria-multiselectable` in multiple mode. Only the selected enabled option, or the first enabled option when none is selected, is in the tab order. Disabled options are not in the tab order.
- H5 only: Enter or Space on an option selects it and prevents the default Space scroll. Repeated keydown events from holding a key do not select it again.
- H5 only: Arrow keys, Home, and End move focus between enabled options, skipping disabled options and wrapping around, without changing the selection.
- Clicks and keyboard events after unmount have no effect.

## API

### Props

| Prop | Description | Type | Default |
|------|------|------|--------|
| model-value / v-model | Selected id(s). A numeric id and its numeric-string form are treated as the same option, for example `1` and `'1'`, including when removing a selected id in multiple mode. In single mode, an array shows only its first value as selected | `string \| number \| Array<string \| number>` | - |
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
| is-disabled | Disable this category | `boolean` |
| badge / dot | Badge text / red dot indicator | `string \| number` / `boolean` |

### TreeSelectChild

| Field | Description | Type |
|-------|-------------|------|
| id | Unique option ID | `string \| number` |
| title | Option label | `string` |
| is-disabled | Disable this option | `boolean` |

### Events

| Event | Description | Params |
|------|------|--------|
| update:modelValue | `v-model` update. Multiple mode emits the selected id array; single mode emits the item `id` | `(value: string \| number \| Array<string \| number>)` |
| update:mainActiveIndex | `v-model:main-active-index` update. Emitted when the left navigation changes | `(index: number)` |
| on-click-nav | Nav clicked | `(index, item)` |
| on-click-item | Option clicked | `(child, activeIds)` |
| on-change | Selection changed | `(value)` |
