---
layout: doc
title: Filter
description: SeeYouUI seeFilter Filter
iframeSrc: /pages/seeFilter/index
---

# Filter

Bottom multi-group filter panel with single/multiple selection, reset and confirm. Complements Dropdown top menus for product lists.

## Platform

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     -      |  OK  |   OK   |

## Examples

### Basic

```html:line-numbers {}
<see-button type="primary" title="Open filter" @click="show = true" />
<see-filter v-model:show="show" v-model="values" :groups="groups" @on-reset="onReset" @on-confirm="onConfirm" />
```

```ts:line-numbers {}
import { ref } from 'vue'
import type { FilterGroup, FilterValues } from 'see-u-ui'

const show = ref(false)
const values = ref<FilterValues>({ brand: null, tag: ['hot'] })
const onReset = (draft: FilterValues) => console.log(draft)
const onConfirm = (result: FilterValues) => console.log(result)
const groups: FilterGroup[] = [
  {
    name: 'brand',
    title: 'Brand',
    type: 'single',
    options: [
      { label: 'Apple', value: 'apple' },
      { label: 'Huawei', value: 'huawei' }
    ]
  },
  {
    name: 'tag',
    title: 'Tags',
    type: 'multiple',
    options: [
      { label: 'Hot', value: 'hot' },
      { label: 'New', value: 'new' }
    ]
  }
]
```

## Draft and confirmation

Each group stores its draft under its unique `name`. The panel displays options in array order and matches selections by `value`. In this example, `tag: ['hot']` keeps Hot checked even if you swap Hot and New in `options`.

If a getter supplies `value`, return the same string or number throughout a render. The row key, selection style and `aria-pressed` each read it. A different value on every read can cause visual and screen reader feedback to disagree.

Toggling a tag keeps selected IDs outside the current list. Reset clears the draft to `{ brand: null, tag: [] }` and emits `onReset`. Confirm updates `values`, emits `onConfirm` and closes the panel.

The live demo applies Reset immediately by assigning `values.value = draft` in the `onReset` handler. To wait for Confirm, leave the bound value unchanged as in the example above.

## Keyboard and invalid values

- The close button, enabled options, reset, and confirm can receive focus. A disabled option has `tabindex` `-1` and is removed from the tab order.
- H5 only: pressing Enter or Space on an enabled option, reset, confirm, or close toggles the option or runs reset, confirm, or close, and prevents Space from scrolling the page. Repeated keydown events from holding a key do not fire again. Pressing Escape inside the panel closes it.
- When `groups` is not an array, no groups are rendered. A `null` or non-object group is ignored. When a group's `options` is not an array, it is treated as empty, and a `null` or non-object option is ignored.
- When `modelValue` is not an object, the draft is treated as empty.
- If a single-select group receives an array, only the first value is shown as selected. If a multiple-select group receives a scalar, that scalar is treated as one selected value, and it is kept when another option is added.

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| show | Visibility (v-model:show) | boolean | false |
| title | Title (zh-CN: 筛选) | string | (zh-CN) |
| groups | Groups | FilterGroup[] | [] |
| model-value | Selected values (v-model) | FilterValues | — |
| reset-text | Reset label (zh-CN: 重置) | string | (zh-CN) |
| confirm-text | Confirm label (zh-CN: 确认) | string | (zh-CN) |
| z-index | z-index | number | 1001 |
| duration | Duration | number | 300 |
| is-close-on-click-overlay | Close on overlay | boolean | true |
| is-round | Round corners | boolean | true |
| is-safe-area | Safe area | boolean | true |
| aria-label | A11y label | string | empty |

### FilterGroup

| Field | Description | Type | Default |
|-------|-------------|------|---------|
| name | Result object key | `string` | — |
| title | Group heading | `string` | — |
| type | Single or multiple selection | `'single' \| 'multiple'` | `'single'` |
| options | Option items | `FilterOption[]` | — |

### FilterOption

| Field | Description | Type | Default |
|-------|-------------|------|---------|
| label | Display text | `string` | — |
| value | Option value | `string \| number` | — |
| isDisabled | Whether the option is disabled. When true, clicking it does not change the selection | `boolean` | — |

### Events

| Event | Description | Payload |
|-------|-------------|---------|
| update:show | Visibility change | boolean |
| update:modelValue | Confirmed values | FilterValues |
| on-confirm | Confirm | FilterValues |
| on-reset | Reset | FilterValues |
| on-open | Opened | — |
| on-close | Closed | — |

### Methods

| Method | Description |
|--------|-------------|
| open | Open |
| close | Close |
| reset | Reset draft |

### Slots

| Slot | Description |
|------|-------------|
| default | Custom content after the option list inside the panel |

## Accessibility

Root `role=dialog`; options use `role=button` and `aria-pressed`.
