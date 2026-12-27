---
layout: doc
title: Cascader
description: SeeYouUI Component Library seeCascader component
iframeSrc: /pages/seeCascader/index
---

# Cascader

> A tab-switching hierarchical selector component that supports unlimited levels of cascading and lazy loading. Features a bottom-sheet popup panel with tab navigation for switching between levels. Ideal for scenarios like region selection and organizational structure selection.

## Platform Differences

| App (vue) | App (nvue) | H5  | Mini Program |
| --------- | ---------- | --- | ------------ |
| √         | √          | √   | √            |

## Basic Usage

- Pass tree-structured data via `options`, and bind the selected value path array using `v-model`.
- The panel automatically confirms and closes after selecting a leaf node.
- Assign a new path array to change the selection from outside the panel. For example, `value.value = ['zhejiang', 'hangzhou']` displays **Zhejiang / Hangzhou** and opens the district list on the next visit. To let the user review the whole path, set `:is-close-on-select-leaf="false"` and leave the toolbar visible.

```html:line-numbers {}
<see-cascader v-model="value" :options="options" />

<script lang="ts" setup>
import { ref } from 'vue'

const value = ref<(string | number)[]>([])
const options = [
  {
    value: 'zhejiang',
    text: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        text: 'Hangzhou',
        children: [
          { value: 'xihu', text: 'Xihu District' },
          { value: 'yuhang', text: 'Yuhang District' }
        ]
      },
      {
        value: 'ningbo',
        text: 'Ningbo',
        children: [
          { value: 'haishu', text: 'Haishu District' },
          { value: 'yinzhou', text: 'Yinzhou District' }
        ]
      }
    ]
  },
  {
    value: 'jiangsu',
    text: 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        text: 'Nanjing',
        children: [
          { value: 'xuanwu', text: 'Xuanwu District' },
          { value: 'gulou', text: 'Gulou District' }
        ]
      }
    ]
  }
]
</script>
```

## Lazy Loading

- Set `isLazy` to `true` to enable lazy loading mode.
- Pass an async loading function via `lazyLoad`. The function receives the current node and returns an array of child options.
- The `isLeaf` field in the option data indicates whether a node is a leaf node.

```html:line-numbers {}
<see-cascader
  v-model="value"
  :options="options"
  isLazy
  :lazyLoad="loadChildren"
/>

<script lang="ts" setup>
import { ref } from 'vue'

const value = ref<(string | number)[]>([])
const options = [
  { value: 'zhejiang', text: 'Zhejiang', isLeaf: false },
  { value: 'jiangsu', text: 'Jiangsu', isLeaf: false }
]

async function loadChildren(node: any) {
  // Simulate async request
  return new Promise((resolve) => {
    setTimeout(() => {
      if (node.value === 'zhejiang') {
        resolve([
          { value: 'hangzhou', text: 'Hangzhou', isLeaf: false },
          { value: 'ningbo', text: 'Ningbo' }
        ])
      } else {
        resolve([
          { value: 'nanjing', text: 'Nanjing' },
          { value: 'suzhou', text: 'Suzhou' }
        ])
      }
    }, 500)
  })
}
</script>
```

## Custom Configuration

- Set the title via `toolbarTitle`.
- Customize button text via `confirmText` and `cancelText`.
- Set `isShowTab` to `false` to hide the level tab navigation.
- Customize field mapping via `valueKey`, `labelKey`, and `childrenKey`.

```html:line-numbers {}
<see-cascader
  v-model="value"
  :options="options"
  toolbarTitle="Select Region"
  confirmText="Confirm"
  cancelText="Close"
  :isShowTab="false"
/>
```

## Disabled Options

- Set `disabled` to `true` in the option data to disable a single option.
- Set `isDisabled` on the component to disable the entire selector.

```html:line-numbers {}
<see-cascader v-model="value" :options="options" />
<see-cascader v-model="value" :options="options" isDisabled />

<script lang="ts" setup>
import { ref } from 'vue'

const value = ref<(string | number)[]>([])
const options = [
  {
    value: 'zhejiang',
    text: 'Zhejiang',
    children: [
      { value: 'hangzhou', text: 'Hangzhou' },
      { value: 'ningbo', text: 'Ningbo', disabled: true }
    ]
  }
]
</script>
```

## Clearable & Separator

- Set isClearable to show a clear button on the trigger; clearing emits onClear.
- Use separator to customize the display text separator (default ` / `).
- Set isCloseOnSelectLeaf to false to require tapping Confirm after selecting a leaf.

```html:line-numbers {}
<see-cascader
  v-model="value"
  :options="options"
  is-clearable
  separator=" > "
  :is-close-on-select-leaf="false"
  @on-clear="handleClear"
/>
```


## Keyboard and option rules

- The trigger is a button with `aria-expanded` and `aria-disabled`. It is not in the tab order when disabled or readonly. Level tabs are a `tablist` of `tab` items with `aria-selected`, and they use a roving tabindex. The option area is a `listbox` of `option` items with `aria-selected` and `aria-disabled`. Only the selected enabled option of the current level, or the first enabled option when none is selected, is in the tab order. Disabled options are not in the tab order.
- H5 only: Enter or Space on the trigger opens the panel. It does not open the panel again if it is already open. The clear button and the toolbar cancel and confirm buttons can also be activated with Enter or Space. Repeated keydown events from holding a key do not activate again.
- H5 only: Enter or Space on an option selects it. ArrowUp and ArrowDown move focus between enabled options, skipping disabled options and wrapping around. Home and End move to the first or last enabled option. Arrow keys only move focus and do not change the selection. ArrowLeft goes back one level.
- H5 only: Enter or Space on a level tab switches to that level. ArrowLeft and ArrowRight switch to the adjacent level and wrap around. Home and End switch to the first or last level.
- H5 only: Escape closes the panel while it is open. The listener is removed when the panel closes and when the component unmounts.
- When `options` is not an array, the panel is empty. `null` or non-object options at the root and in children are hidden. Children that are not an array are treated as having no children.
- A non-empty string or number `modelValue` is treated as a single-level path. An empty string is treated as an empty path.
- A `lazyLoad` result that is not an array is treated as an empty list. If the component has unmounted, or the loading panel has been replaced, the result is discarded.

## API

### Props

| Parameter | Description | Type | Default |
| --- | --- | --- | --- |
| modelValue | Selected value path array (v-model). A non-empty string or number is treated as a single-level path, and an empty string is treated as an empty path | `(string \| number)[]` | `[]` |
| options | Option data (tree structure). A non-array shows an empty panel, and `null` or non-object options are hidden | `CascaderOption[]` | `[]` |
| placeholder | Placeholder text. Empty uses the locale pack: `请选择` in Chinese, `Please select` in English | `string` | `''` |
| isDisabled | Whether disabled | `boolean` | `false` |
| isReadonly | Whether readonly | `boolean` | `false` |
| isShowToolbar | Whether to show the top toolbar | `boolean` | `true` |
| toolbarTitle | Toolbar title | `string` | `''` |
| confirmText | Confirm button text. Empty uses the locale pack: `确认` in Chinese, `Confirm` in English | `string` | `''` |
| cancelText | Cancel button text. Empty uses the locale pack: `取消` in Chinese, `Cancel` in English | `string` | `''` |
| valueKey | Key name for value | `string` | `'value'` |
| labelKey | Key name for label | `string` | `'text'` |
| childrenKey | Key name for children | `string` | `'children'` |
| isLazy | Whether to lazy-load child options | `boolean` | `false` |
| lazyLoad | Lazy loading function. A result that is not an array is treated as an empty list. The result is discarded if the component has unmounted or the loading panel has been replaced | `(node: CascaderOption) => Promise<CascaderOption[]>` | - |
| size | Size | `'small' \| 'default' \| 'large'` | `'default'` |
| isBorder | Whether to show border | `boolean` | `true` |
| name | Form field name | `string` | `''` |
| isShowTab | Whether to show level tab navigation | `boolean` | `true` |
| isClearable | Whether to show the clear button | `boolean` | `false` |
| separator | Separator for the trigger display text | `string` | `' / '` |
| isCloseOnSelectLeaf | Auto-confirm and close after selecting a leaf | `boolean` | `true` |

**CascaderOption Type Definition:**

| Field | Description | Type | Required |
| --- | --- | --- | --- |
| value | Option value | `string \| number` | Yes |
| text | Option text | `string` | Yes |
| disabled | Whether disabled | `boolean` | No |
| isLeaf | Whether it is a leaf node (used in lazy loading mode) | `boolean` | No |
| children | List of child options | `CascaderOption[]` | No |

### Events

| Event | Description | Callback Parameters |
| --- | --- | --- |
| onChange | Triggered when the value changes | `value: (string \| number)[]` |
| onConfirm | Triggered when the confirm button is clicked | `value: (string \| number)[]` |
| onCancel | Triggered when the cancel button or overlay is clicked | - |
| onClear | Emitted when the clear button is clicked | - |
| onTabChange | Triggered when switching level tabs | `index: number` |
| update:modelValue | `v-model` selected path update | `value: (string \| number)[]` |

### Methods

| Method | Description | Params |
| --- | --- | --- |
| open | Open the panel | - |
| close | Close the panel | - |
| clear | Clear the selected path | - |

