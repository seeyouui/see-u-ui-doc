---
layout: doc
outline: deep
title: useTree
titleTemplate: SeeYouUI - useTree
description: SeeYouUI component library useTree Hook
iframeSrc: /pages/index/index
---

# Tree Data（useTree）

Tree data management Hook providing flattening, expand/collapse, selection, search filtering, and lazy loading.

## Basic Usage

```typescript
import { ref } from 'vue'
import { useTree } from '@/uni_modules/see-u-ui/utils/hooks/useTree'

const treeData = ref([
  {
    id: 1,
    label: 'Node 1',
    children: [
      { id: 11, label: 'Node 1-1' },
      { id: 12, label: 'Node 1-2' }
    ]
  }
])

const { flatNodes, toggleExpand, expandAll, collapseAll } = useTree({
  data: treeData
})
```

## API

### Options

| Property | Type | Required | Default | Description |
|----------|------|----------|---------|-------------|
| data | Ref&lt;TreeNode[]&gt; | Yes | - | Tree data (reactive) |
| keyField | string | No | `'id'` | Key field name |
| labelField | string | No | `'label'` | Label field name |
| childrenField | string | No | `'children'` | Children field name |
| selectMode | string | No | - | Declared in the options type only. `useTree` never reads it, so passing it has no effect; selection mode is handled by the SeeTree component itself |
| isLazy | boolean | No | `false` | Whether lazy loading |
| checkedKeys | Ref&lt;(string \| number)[]&gt; | No | - | Declared in the options type only; `useTree` does not read it. To set initial checked keys, update the returned `checkedKeys` after calling the hook |
| expandedKeys | Ref&lt;(string \| number)[]&gt; | No | - | Declared in the options type only; `useTree` does not read it. To set initial expanded keys, use the returned `setExpandedKeys` |

### selectMode Values

These values only apply to the `selectMode` prop of the SeeTree component; `useTree` does not use them.

| Value | Description |
|-------|-------------|
| single | Single select |
| multiple | Multiple select |
| check-cascade | Cascade selection (parent-child linked) |

### TreeNode

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| id | string \| number | Yes | Node unique identifier |
| label | string | Yes | Node label |
| children | TreeNode[] | No | Children nodes |
| isDisabled | boolean | No | Whether disabled |
| isLeaf | boolean | No | Whether leaf node |

### FlatNode

| Property | Type | Description |
|----------|------|-------------|
| node | TreeNode | Original node |
| level | number | Nesting level |
| parentKey | string \| number \| null | Parent node key |
| expanded | boolean | Whether expanded |
| isLeaf | boolean | Whether leaf node |
| hasChildren | boolean | Whether has children |
| visible | boolean | Whether visible (search filter) |
| checked | boolean | Whether checked |
| indeterminate | boolean | Whether indeterminate. `useTree` always returns `false`; it does not compute an indeterminate state |
| loading | boolean | Whether loading. `loadingKeys` is only removed from in `loadChildren` and never added to, so this is always `false` |

### Returns

| Property/Method | Type | Description |
|-----------------|------|-------------|
| flatNodes | ComputedRef&lt;FlatNode[]&gt; | Flattened node list |
| expandedKeys | Ref&lt;Set&lt;string \| number&gt;&gt; | Expanded node keys |
| checkedKeys | Ref&lt;Set&lt;string \| number&gt;&gt; | Checked node keys |
| selectedKey | Ref&lt;string \| number \| null&gt; | Currently selected key |
| toggleExpand | (key: string \| number) => void | Toggle expand/collapse |
| toggleCheck | (key: string \| number) => void | Toggle check state |
| selectNode | (key: string \| number) => void | Select node (single) |
| expandAll | () => void | Expand all nodes |
| collapseAll | () => void | Collapse all nodes |
| filterNodes | (query: string) => void | Matches a substring of `labelField` case-insensitively and expands the ancestors of matching loaded nodes. An empty query clears the filter and keeps the current expansion state |
| loadChildren | (key: string \| number, children: TreeNode[]) => void | Lazy load children. It deep-clones the current `data`, replaces the matched node's children with the passed `children` array (that array is stored as-is, not cloned), and then replaces `data` with the clone. The original array is not mutated in place, but `data` now refers to the clone. The key is added to `expandedKeys` whether or not it is found. If the key is missing, `data` is still replaced with the clone, but no children are written |
| getCheckedNodes | () => TreeNode[] | Returns checked nodes in depth-first order, parent before children and siblings in array order. Includes nodes hidden by a filter or a collapsed branch |
| getExpandedKeys | () => (string \| number)[] | Get expanded keys |
| setExpandedKeys | (keys: (string \| number)[]) => void | Set expanded keys |
| appendNode | (parentKey: string \| number \| null, node: TreeNode) => void | Add node. It deep-clones the current `data`, writes to the clone, and replaces `data` with that clone, so the original array is not mutated in place, but `data` now refers to the clone. A `parentKey` of `null` appends at the root; otherwise the node is appended to the matched parent's children. The passed `node` is stored as-is, not cloned. If the parent is missing, `data` is still replaced with the clone, but no node is added |
| removeNode | (key: string \| number) => void | Remove node. It deep-clones the current `data`, removes the matched node from the clone, and replaces `data` with the clone. If the key is missing, `data` is still replaced with the clone |
| updateNode | (key: string \| number, data: Partial&lt;TreeNode&gt;) => void | Update node. It deep-clones the current `data`, merges the `data` argument into the matched node on the clone, and replaces the tree data with the clone. If the key is missing, the tree data is still replaced with the clone |

## Examples

### Expand/Collapse

```typescript
const { toggleExpand, expandAll, collapseAll } = useTree({ data: treeData })

// Toggle single node
toggleExpand(1)

// Expand all
expandAll()

// Collapse all
collapseAll()
```

### Checking Nodes

For repeated lookups of a few checked nodes in a large tree, use `ref` with unique node keys and edit nodes through `treeData.value`. This lets the hook reuse its index and refresh it when the tree changes.

```typescript
import { watch } from 'vue'

const { toggleCheck, getCheckedNodes, checkedKeys } = useTree({ data: treeData })

watch(checkedKeys, (keys) => {
  console.log(Array.from(keys)) // [12, 11]
})

// Each toggle affects only the specified node.
toggleCheck(12)
toggleCheck(11)
console.log(getCheckedNodes().map(node => node.id)) // [11, 12]
```

### Search Filter

Rows marked `visible` include the matches and their ancestors. Manually collapsing a branch removes its descendants from `flatNodes` until you expand it again.

```typescript
const { filterNodes, flatNodes } = useTree({ data: treeData })

filterNodes('1-2')
const visibleIds = flatNodes.value.filter(row => row.visible).map(row => row.node.id)
console.log(visibleIds) // [1, 12]
filterNodes('')
```

### Dynamic Operations

```typescript
const { appendNode, removeNode, updateNode } = useTree({ data: treeData })

// Add child node
appendNode(1, { id: 13, label: 'Node 1-3' })

// Remove node
removeNode(11)

// Update node
updateNode(1, { label: 'New Node 1' })
```

### Lazy Loading

```typescript
const { toggleExpand, loadChildren } = useTree({
  data: treeData,
  isLazy: true
})

// Listen for expand events, load children
const handleExpand = (node) => {
  if (node.children.length === 0) {
    // Async load children
    fetchChildren(node.id).then((children) => {
      loadChildren(node.id, children)
    })
  }
}
```
