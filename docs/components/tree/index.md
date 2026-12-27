---
layout: doc
outline: deep
title: Tree 树形组件
titleTemplate: SeeYouUI - Tree 树形组件
description: SeeYouUI 组件库 seeTree 树形组件
iframeSrc: /pages/seeTree/index
---

# Tree 树形组件

展示层级数据，支持单选、复选框、搜索过滤和虚拟滚动。

## 基础用法

修改已有节点时，请通过 Vue 的响应式代理更新属性。新增、删除或调整根节点顺序时，请给 `<see-tree>` 传入新的 `data` 数组。

```vue
<template>
  <see-tree :data="data" />
</template>

<script setup>
const data = [
  {
    id: 1,
    label: '节点1',
    children: [
      { id: 11, label: '节点1-1' },
      { id: 12, label: '节点1-2' }
    ]
  },
  { id: 2, label: '节点2' }
]
</script>
```

## 复选框

请为每个节点设置全树唯一且稳定的 `id`，也可通过 `keyField` 指定其他字段。使用上方数据，先勾选节点 `12` 再勾选 `11`，`getCheckedNodes()` 仍按树中顺序返回 `11`、`12` 两个节点。折叠分支或筛选不会清除勾选状态。

```vue
<template>
  <see-tree :data="data" :is-checkable="true" />
</template>
```

## 搜索过滤

输入 `1-2` 后，组件会自动展开匹配节点的祖先分支。`onSearch` 返回的 `filteredNodes` 包含 `节点1` 和 `节点1-2`。清空搜索时，分支保持展开。

```vue
<template>
  <see-tree :data="data" :is-filterable="true" />
</template>
```

## 虚拟树勾选

在长列表中使用 `is-virtual`。用像素指定视口高度和节点行高，只挂载视口附近的节点。已经展开的大树可以在勾选时复用层级结构。搜索、展开和替换数据仍需处理相关节点。

如果节点的键由 getter 计算，请保持返回值稳定。替换节点时沿用原来的键，可以保留该节点的勾选和展开状态。

`v-model` 保存已勾选的键。点击复选框只切换当前节点，父子节点不会自动联动。需要默认展开时，在挂载后调用 `expandAll()`。

```vue
<template>
  <see-tree
    ref="treeRef" v-model="checkedKeys" :data="nodes" key-field="id"
    is-checkable is-virtual :virtual-height="400" :node-height="44"
  />
</template>

<script setup>
import { onMounted, ref } from 'vue'

const treeRef = ref(null)
const checkedKeys = ref([0])
const nodes = ref([{
  id: 'team',
  label: 'Team',
  children: Array.from({ length: 1000 }, (_, id) => ({ id, label: 'User ' + id }))
}])
onMounted(() => treeRef.value.expandAll())
</script>
```

## TreeNode

| 属性 | 类型 | 说明 |
|------|------|------|
| id | string \| number | 节点唯一标识 |
| label | string | 节点标签 |
| children | TreeNode[] | 子节点列表 |
| isDisabled | boolean | 是否禁用 |
| isLeaf | boolean | 是否为叶子节点 |
| icon | string | 节点图标 |

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| data | TreeNode[] | `[]` | 树形数据 |
| modelValue | (string \| number)[] | `[]` | 选中的节点 key 列表 |
| selectMode | `'single' \| 'multiple' \| 'check-cascade'` | `'single'` | 选择模式 |
| childrenField | string | `'children'` | 子节点字段名 |
| labelField | string | `'label'` | 标签字段名 |
| keyField | string | `'id'` | 主键字段名 |
| isAccordion | boolean | `false` | 是否启用手风琴模式。当前实现不会读取该属性，展开一个节点不会收起同级节点 |
| isShowConnector | boolean | `false` | 是否显示连接线。当前实现不会读取该属性，不会绘制连接线 |
| isCheckable | boolean | `false` | 是否显示复选框 |
| isExpandAll | boolean | `false` | 是否默认展开所有节点。当前实现不会读取该属性；需要展开全部时调用暴露的 `expandAll` |
| isFilterable | boolean | `false` | 是否可搜索 |
| isLazy | boolean | `false` | 是否启用懒加载 |
| isVirtual | boolean | `false` | 是否启用虚拟滚动（默认关闭；开启后按 nodeHeight/virtualHeight 窗口渲染可见节点） |
| virtualHeight | number | `400` | 虚拟滚动可视区域高度（px，仅 isVirtual） |
| nodeHeight | number | `44` | 节点高度（px，虚拟窗口行高） |
| indent | number | `24` | 缩进量（px） |
| emptyText | string | `''` | 空数据提示文字；为空时使用语言包：中文「暂无数据」，英文「No Data」 |
| searchPlaceholder | string | `''` | 搜索框占位文字（为空时走 i18n `search`） |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| update:modelValue | `(string \| number)[]` | `v-model` 更新。勾选或选择变化时触发；单选且不可勾选时为当前选中 key 的数组，未选中时为空数组 |
| onNodeClick | node | 节点点击 |
| onNodeExpand | node, expanded | 节点展开/折叠 |
| onCheckChange | checkedKeys, node | 选中状态变更 |
| onLazyLoad | node, resolve | 预留事件，当前组件不会自动触发 |
| onSearch | query, filteredNodes | 搜索触发 |

## Expose

| 方法名 | 参数 | 说明 |
|--------|------|------|
| getCheckedNodes | - | 获取选中的节点 |
| getExpandedKeys | - | 获取展开的 key 列表 |
| setExpandedKeys | keys | 设置展开的 key 列表 |
| expandAll | - | 展开所有节点 |
| collapseAll | - | 折叠所有节点 |
| filter | query | 过滤节点 |
| scrollToNode | key | 滚动到指定节点（仅 isVirtual 为 true 时生效） |
| appendNode | parentKey, node | 添加节点 |
| removeNode | key | 移除节点 |
| updateNode | key, data | 更新节点 |
