---
layout: doc
outline: deep
title: Tree
titleTemplate: SeeYouUI - Tree
description: SeeYouUI component library seeTree component
iframeSrc: /pages/seeTree/index
---

# Tree

Tree data display and selection component. Supports single/multiple/cascade selection, search filtering, and lazy loading.

## Basic Usage

Edit existing nodes through Vue’s reactive proxy. When adding, removing or reordering root nodes, pass a new `data` array to `<see-tree>`.

```vue
<template>
  <see-tree :data="data" />
</template>

<script setup>
const data = [
  {
    id: 1,
    label: 'Node 1',
    children: [
      { id: 11, label: 'Node 1-1' },
      { id: 12, label: 'Node 1-2' }
    ]
  },
  { id: 2, label: 'Node 2' }
]
</script>
```

## Checkbox

Give every node a unique, stable `id` or specify a different `keyField`. With the data above, checking node `12` and then node `11` makes `getCheckedNodes()` return nodes `11` and `12` in tree order. Collapsing a branch or filtering the tree preserves the checked nodes.

```vue
<template>
  <see-tree :data="data" :is-checkable="true" />
</template>
```

## Search Filter

Typing `1-2` expands the matching node’s ancestors. The `onSearch` event includes both `Node 1` and `Node 1-2` in `filteredNodes`. Clearing the search leaves the branch expanded.

```vue
<template>
  <see-tree :data="data" :is-filterable="true" />
</template>
```

## TreeNode

| Property | Type | Description |
|----------|------|-------------|
| id | string \| number | Node unique identifier |
| label | string | Node label |
| children | TreeNode[] | Children nodes |
| isDisabled | boolean | Whether disabled |
| isLeaf | boolean | Whether leaf node |
| icon | string | Node icon |

## Props

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| data | TreeNode[] | `[]` | Tree data |
| modelValue | (string \| number)[] | `[]` | Selected node keys |
| selectMode | `'single' \| 'multiple' \| 'check-cascade'` | `'single'` | Selection mode |
| childrenField | string | `'children'` | Children field name |
| labelField | string | `'label'` | Label field name |
| keyField | string | `'id'` | Key field name |
| isAccordion | boolean | `false` | Whether accordion mode. The current implementation does not read this prop, so expanding a node does not collapse its siblings |
| isShowConnector | boolean | `false` | Whether to show connector lines. The current implementation does not read this prop, so connector lines are not drawn |
| isCheckable | boolean | `false` | Whether to show checkboxes |
| isExpandAll | boolean | `false` | Whether to expand all by default. The current implementation does not read this prop; call the exposed `expandAll` to expand every node |
| isFilterable | boolean | `false` | Whether searchable |
| isLazy | boolean | `false` | Whether lazy loading |
| isVirtual | boolean | `false` | Enable virtual window (default off; windows visible nodes by nodeHeight/virtualHeight) |
| virtualHeight | number | `400` | Virtual viewport height in px (isVirtual only) |
| nodeHeight | number | `44` | Node row height in px (virtual window) |
| indent | number | `24` | Indent (px) |
| emptyText | string | `''` | Empty text. Empty uses the locale pack: `暂无数据` in Chinese, `No Data` in English |
| searchPlaceholder | string | `''` | Search placeholder (falls back to i18n `search`) |

## Events

| Event | Parameters | Description |
|-------|-----------|-------------|
| update:modelValue | `(string \| number)[]` | `v-model` update. Emitted when checking or selection changes. In single select without checkboxes it is an array of the selected key, or an empty array when nothing is selected |
| onNodeClick | node | Node click |
| onNodeExpand | node, expanded | Node expand/collapse |
| onCheckChange | checkedKeys, node | Check change |
| onLazyLoad | node, resolve | Lazy load trigger |
| onSearch | query, filteredNodes | Search trigger |

## Expose

| Method | Parameters | Description |
|--------|-----------|-------------|
| getCheckedNodes | - | Get checked nodes |
| getExpandedKeys | - | Get expanded keys |
| setExpandedKeys | keys | Set expanded keys |
| expandAll | - | Expand all |
| collapseAll | - | Collapse all |
| filter | query | Filter nodes |
| scrollToNode | key | Scroll to a node (only effective when isVirtual is true) |
| appendNode | parentKey, node | Add node |
| removeNode | key | Remove node |
| updateNode | key, data | Update node |
