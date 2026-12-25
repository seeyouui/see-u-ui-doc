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

## API

### Props

| Prop | Description | Type | Default |
|------|------|------|--------|
| model-value / v-model | Selected id(s) | `string \| number \| Array<string \| number>` | - |
| main-active-index / v-model:main-active-index | Active nav index. The right-side content uses this index clamped between 0 and the last item, or 0 when items is empty. An out-of-range value is not written back to the binding | `number` | `0` |
| items | Data | `TreeSelectItem[]` | `[]` |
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
