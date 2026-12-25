---
layout: doc
outline: deep
title: Sidebar
titleTemplate: SeeYouUI - Sidebar
description: SeeYouUI SeeSidebar vertical navigation
iframeSrc: /pages/seeSidebar/index
---

# Sidebar

> Vertical side navigation for category switching. Supports badge/dot, disabled items, indicator bar, and custom width/colors.

## Platform compatibility

|  App(vue)  |  App(nvue)  |  H5  |  Mini Program  |
| :-------: | :--------: | :--: | :------------: |
|     ✅    |     ✅     |  ✅  |       ✅       |

## Examples

### Basic

```html:line-numbers {}
<see-sidebar v-model="active" :items="[
  { title: 'Category 1' },
  { title: 'Category 2' },
  { title: 'Category 3' }
]" />
```

### Badge & disabled

```html:line-numbers {}
<see-sidebar v-model="active" :items="[
  { title: 'Hot', name: 'hot', badge: 5 },
  { title: 'New', name: 'new', dot: true },
  { title: 'Off', name: 'off', isDisabled: true }
]" />
```

## Keyboard and Selection

- A roving tabindex is used: only the selected enabled item is focusable. If the selected item is missing or disabled, the first enabled item is focusable. The other items, including disabled items, have `tabindex` `-1`.
- H5 only: Enter or Space activates the current item and prevents the default behavior. Repeated keydown events from a held key do not activate it again.
- H5 only: arrow keys move and activate among enabled items, skipping disabled items and wrapping around. Home moves to the first enabled item, and End moves to the last enabled item. Focus moves to the reached item.
- The selected item prefers an item whose `name` matches `modelValue`. Only when no `name` matches, and `modelValue` is an integer within range, is it treated as an index. A `name` that equals another item's index therefore does not mark two items as selected.
- When `items` is `null` or not an array, it is treated as an empty list. A `null` or non-object entry is hidden, but later items keep their original indexes.
- A tap or keyboard action after unmount has no effect.

## API

### Props

| Prop | Description | Type | Default |
|------|-------------|------|---------|
| model-value / v-model | Active key or index | `string \| number` | `0` |
| items | Items | `SidebarItem[]` | `[]` |
| width | Width | `string` | `'180rpx'` |
| active-color | Active color | `string` | - |
| inactive-color | Inactive color | `string` | - |
| bg-color | Background | `string` | - |
| show-indicator | Show indicator bar | `boolean` | `true` |

### SidebarItem

| Field | Description | Type |
|-------|-------------|------|
| title | Label | `string` |
| name | Unique key (falls back to index) | `string \| number` |
| is-disabled | Whether disabled | `boolean` |
| badge | Badge content | `string \| number` |
| dot | Red dot | `boolean` |

### Events

| Event | Description | Params |
|------|-------------|--------|
| update:modelValue | `v-model` update. Emitted when an enabled, unselected item is clicked. The value is the item `name`, or its index when `name` is absent | `(value: string \| number)` |
| on-change | Selection changed | `(value, index, item)` |
| on-click | Item clicked | `(value, index, item)` |
