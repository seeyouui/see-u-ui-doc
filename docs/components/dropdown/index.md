---
layout: doc
outline: deep
title: Dropdown 下拉菜单
titleTemplate: SeeYouUI - Dropdown 下拉菜单
description: SeeYouUI 组件库 seeDropdown 下拉菜单组件
iframeSrc: /pages/seeDropdown/index
---

# Dropdown 下拉菜单

向下弹出的菜单面板。由 `see-dropdown` 容器 + `see-dropdown-item` 菜单项 + `see-dropdown-panel` 面板三部分组成，按 `name` 关联菜单项与面板。

> 用法说明：`#panels` 插槽中**必须**使用 `see-dropdown-panel` 包裹每个面板，并通过 `name` 与对应的 `see-dropdown-item` 关联。组件根据当前激活的 item 自动切换显示对应的 panel。

## 基础用法

Git 源码支持 `import { SeeDropdown, SeeDropdownItem, SeeDropdownPanel } from '@/uni_modules/see-u-ui'`。使用 npm `see-u-ui@1.3.3` 时，请用 easycom 或直接从 `see-u-ui/src/components/see-dropdown-panel/see-dropdown-panel.vue` 导入面板。

```vue
<template>
  <see-dropdown>
    <template #menu>
      <see-dropdown-item name="sort" title="排序" />
      <see-dropdown-item name="filter" title="筛选" />
    </template>
    <template #panels>
      <see-dropdown-panel name="sort">
        <view>排序面板内容</view>
      </see-dropdown-panel>
      <see-dropdown-panel name="filter">
        <view>筛选面板内容</view>
      </see-dropdown-panel>
    </template>
  </see-dropdown>
</template>
```

## 禁用项

```vue
<template>
  <see-dropdown>
    <template #menu>
      <see-dropdown-item name="enabled" title="可选" />
      <see-dropdown-item name="disabled" title="禁用" :is-disabled="true" />
    </template>
    <template #panels>
      <see-dropdown-panel name="enabled">
        <view>可选面板内容</view>
      </see-dropdown-panel>
    </template>
  </see-dropdown>
</template>
```

## 无遮罩

```vue
<template>
  <see-dropdown :is-overlay="false">
    <template #menu>
      <see-dropdown-item name="sort" title="排序" />
    </template>
    <template #panels>
      <see-dropdown-panel name="sort">
        <view>排序面板内容</view>
      </see-dropdown-panel>
    </template>
  </see-dropdown>
</template>
```

## 展开状态与键盘

- 点击菜单项会切换对应面板：再次点击已展开的菜单项会关闭它。点击另一个菜单项会先关闭当前面板并触发 `onClose`，再打开新面板并触发 `onOpen`。
- 菜单栏位于遮罩之上，因此面板展开时仍可直接点击其它菜单项进行切换。
- 通过暴露方法 `open` 打开面板时，如果该面板已经展开则保持不变，不会关闭；目标菜单项被禁用时不会打开。
- 展开中的菜单项被移除，或在展开期间变为禁用时，面板和遮罩会关闭，并触发 `onClose`。
- 菜单项的 `role` 为 `button`，并带有 `aria-expanded` 与 `aria-disabled`。未禁用时 `tabindex` 为 `0`，禁用时为 `-1`。
- H5 下，聚焦的菜单项可用 Enter 或空格键切换面板；按 Escape 会关闭当前展开的面板。

## Props (Dropdown)

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| modelValue | Record<string, any> | `{}` | 当前选中值。当前实现不会读取该属性，也不会通过它同步选中状态 |
| zIndex | number | `100` | 层级 |
| duration | number | `200` | 动画时长（ms）。当前实现不会读取该属性，修改它不会改变展开或收起动画 |
| isOverlay | boolean | `true` | 是否显示遮罩 |
| closeOnClickOverlay | boolean | `true` | 点击遮罩是否关闭 |

## Props (DropdownItem)

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| name | string | - | 唯一标识（必填），与 `see-dropdown-panel` 的 name 对应 |
| title | string | `''` | 显示标题 |
| menuType | `'single' \| 'multiple' \| 'cascade' \| 'date' \| 'custom'` | `'single'` | 菜单类型。当前实现只会把它登记到菜单项记录中，菜单和面板都不会读取它，修改它不会改变展示 |
| options | DropdownOption[] | `[]` | 选项列表。当前实现只会把它登记到菜单项记录中，菜单和面板都不会读取它。面板内容只来自 `see-dropdown-panel` 的插槽，传入 options 不会渲染选项 |
| isDisabled | boolean | `false` | 是否禁用 |
| placeholder | string | `''` | 占位文字；title 与 placeholder 都为空时显示当前语言的“请选择”/“Please select” |

## Props (DropdownPanel)

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| name | string | - | 唯一标识（必填），与 `see-dropdown-item` 的 name 对应 |

## Events (Dropdown)

| 事件名 | 参数 | 说明 |
|--------|------|------|
| onChange | value, name | 选项变更 |
| onOpen | name | 面板打开 |
| onClose | name | 面板关闭 |

## Expose (Dropdown)

| 方法名 | 参数 | 说明 |
|--------|------|------|
| open | name | 打开指定面板。该面板已展开时保持不变；目标菜单项被禁用时不打开 |
| close | name | 关闭指定面板 |
| closeAll | - | 关闭所有面板 |
| reset | - | 重置所有选项 |

## Slots

| 组件 | 插槽名 | 说明 |
|------|--------|------|
| `see-dropdown` | menu | 菜单栏（放置 `see-dropdown-item`） |
| `see-dropdown` | panels | 面板容器（放置 `see-dropdown-panel`） |
| `see-dropdown-panel` | default | 单个面板的内容 |
