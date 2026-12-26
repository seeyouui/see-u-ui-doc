---
layout: doc
outline: deep
title: useTree 树形数据
titleTemplate: SeeYouUI - useTree 树形数据
description: SeeYouUI 组件库 useTree 树形数据 Hook
iframeSrc: /pages/index/index
---

# 树形数据（useTree）

树形数据管理 Hook，提供扁平化、展开/折叠、选中、搜索过滤、懒加载等功能。

## 基础用法

```typescript
import { ref } from 'vue'
import { useTree } from '@/uni_modules/see-u-ui/utils/hooks/useTree'

const treeData = ref([
  {
    id: 1,
    label: '节点1',
    children: [
      { id: 11, label: '节点1-1' },
      { id: 12, label: '节点1-2' }
    ]
  }
])

const { flatNodes, toggleExpand, expandAll, collapseAll } = useTree({
  data: treeData
})
```

## API

### 参数

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| data | Ref&lt;TreeNode[]&gt; | 是 | - | 树形数据（响应式） |
| keyField | string | 否 | `'id'` | 主键字段名 |
| labelField | string | 否 | `'label'` | 标签字段名 |
| childrenField | string | 否 | `'children'` | 子节点字段名 |
| selectMode | string | 否 | - | 仅为类型声明，`useTree` 内部不会读取该选项，传入不会改变行为；选择模式由 SeeTree 组件自身处理 |
| isLazy | boolean | 否 | `false` | 是否启用懒加载 |
| checkedKeys | Ref&lt;(string \| number)[]&gt; | 否 | - | 仅为类型声明，`useTree` 不会读取；初始勾选请在调用后直接修改返回的 `checkedKeys` |
| expandedKeys | Ref&lt;(string \| number)[]&gt; | 否 | - | 仅为类型声明，`useTree` 不会读取；初始展开请使用返回的 `setExpandedKeys` |

### selectMode 可选值

以下取值仅 SeeTree 组件的 `selectMode` 属性生效，`useTree` 不使用它们。

| 值 | 说明 |
|------|------|
| single | 单选 |
| multiple | 多选 |
| check-cascade | 级联选择（父子联动） |

### TreeNode

| 属性 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | string \| number | 是 | 节点唯一标识 |
| label | string | 是 | 节点标签 |
| children | TreeNode[] | 否 | 子节点列表 |
| isDisabled | boolean | 否 | 是否禁用 |
| isLeaf | boolean | 否 | 是否为叶子节点 |

### FlatNode

| 属性 | 类型 | 说明 |
|------|------|------|
| node | TreeNode | 原始节点 |
| level | number | 层级 |
| parentKey | string \| number \| null | 父节点 key |
| expanded | boolean | 是否展开 |
| isLeaf | boolean | 是否叶子节点 |
| hasChildren | boolean | 是否有子节点 |
| visible | boolean | 是否可见（搜索过滤） |
| checked | boolean | 是否选中 |
| indeterminate | boolean | 是否半选；`useTree` 始终返回 `false`，不会计算半选状态 |
| loading | boolean | 是否加载中；`loadingKeys` 只会在 `loadChildren` 中被移除，从未被添加，因此始终为 `false` |

### 返回值

| 属性/方法 | 类型 | 说明 |
|-----------|------|------|
| flatNodes | ComputedRef&lt;FlatNode[]&gt; | 扁平化后的节点列表 |
| expandedKeys | Ref&lt;Set&lt;string \| number&gt;&gt; | 展开的节点 key 集合 |
| checkedKeys | Ref&lt;Set&lt;string \| number&gt;&gt; | 选中的节点 key 集合 |
| selectedKey | Ref&lt;string \| number \| null&gt; | 当前选中的 key |
| toggleExpand | (key: string \| number) => void | 切换展开/折叠 |
| toggleCheck | (key: string \| number) => void | 切换选中状态 |
| selectNode | (key: string \| number) => void | 选择节点（单选） |
| expandAll | () => void | 展开所有节点 |
| collapseAll | () => void | 折叠所有节点 |
| filterNodes | (query: string) => void | 按 `labelField` 做不区分大小写的子串匹配，自动展开已加载匹配节点的祖先。传入空字符串清除过滤，保留当前展开状态 |
| loadChildren | (key: string \| number, children: TreeNode[]) => void | 懒加载子节点。先深拷贝当前 `data`，再把匹配节点的子节点替换为传入的 `children`（直接使用该数组，不再拷贝），然后用副本替换 `data`，因此外部传入的原数组不会被原地修改，但 `data` 的引用会变成这份副本。无论是否找到该 key，都会把这个 key 加入 `expandedKeys`；找不到时仍会替换 `data` 为副本，但不会写入子节点 |
| getCheckedNodes | () => TreeNode[] | 按深度优先顺序返回勾选节点，先父后子，同级按数组顺序排列。包含因过滤或折叠而隐藏的勾选节点 |
| getExpandedKeys | () => (string \| number)[] | 获取展开的 key 列表 |
| setExpandedKeys | (keys: (string \| number)[]) => void | 设置展开的 key 列表 |
| appendNode | (parentKey: string \| number \| null, node: TreeNode) => void | 添加节点。先深拷贝当前 `data`，再写入副本并用副本替换 `data`，因此原数组不会被原地修改，但 `data` 的引用会变成这份副本。`parentKey` 为 `null` 时追加到根级；否则追加到匹配父节点的子节点。传入的 `node` 直接放入，不再拷贝。找不到父节点时仍会替换 `data` 为副本，但不会添加节点 |
| removeNode | (key: string \| number) => void | 移除节点。先深拷贝当前 `data`，再从副本中移除匹配节点，并用副本替换 `data`。找不到该 key 时仍会替换 `data` 为副本 |
| updateNode | (key: string \| number, data: Partial&lt;TreeNode&gt;) => void | 更新节点。先深拷贝当前 `data`，再把 `data` 参数合并到副本中的匹配节点，并用副本替换树数据。找不到该 key 时仍会替换树数据为副本 |

## 示例

### 展开/折叠

```typescript
const { toggleExpand, expandAll, collapseAll } = useTree({ data: treeData })

// 切换单个节点
toggleExpand(1)

// 展开所有
expandAll()

// 折叠所有
collapseAll()
```

### 勾选节点

大树中频繁读取少量勾选节点时，建议用 `ref` 保存树、为每个节点设置唯一的键，并通过 `treeData.value` 更新节点。这样可以复用索引，树结构变化时索引也会更新。

```typescript
import { watch } from 'vue'

const { toggleCheck, getCheckedNodes, checkedKeys } = useTree({ data: treeData })

watch(checkedKeys, (keys) => {
  console.log(Array.from(keys)) // [12, 11]
})

// 每次只切换指定节点，父子节点独立勾选。
toggleCheck(12)
toggleCheck(11)
console.log(getCheckedNodes().map(node => node.id)) // [11, 12]
```

### 搜索过滤

`visible` 为 `true` 的行包含命中节点和它们的祖先。手动折叠某个分支后，它的后代会暂时从 `flatNodes` 中移除，再次展开后恢复。

```typescript
const { filterNodes, flatNodes } = useTree({ data: treeData })

filterNodes('1-2')
const visibleIds = flatNodes.value.filter(row => row.visible).map(row => row.node.id)
console.log(visibleIds) // [1, 12]
filterNodes('')
```

### 动态操作

```typescript
const { appendNode, removeNode, updateNode } = useTree({ data: treeData })

// 添加子节点
appendNode(1, { id: 13, label: '节点1-3' })

// 移除节点
removeNode(11)

// 更新节点
updateNode(1, { label: '新节点1' })
```

### 懒加载

```typescript
const { toggleExpand, loadChildren } = useTree({
  data: treeData,
  isLazy: true
})

// 监听展开事件，加载子节点
const handleExpand = (node) => {
  if (node.children.length === 0) {
    // 异步加载子节点
    fetchChildren(node.id).then((children) => {
      loadChildren(node.id, children)
    })
  }
}
```
