---
layout: doc
title: Cascader 级联选择器
description: SeeYouUI 组件库 seeCascader 级联选择器组件
iframeSrc: /pages/seeCascader/index
---

# Cascader 级联选择器

> Tab 切换式层级选择器组件，支持无限级联动和懒加载。底部弹出面板，通过 Tab 标签页切换层级，适用于省市区选择、组织架构选择等多层级数据选择场景。

## 平台差异说明

| App（vue） | App（nvue） | H5  | 小程序 |
| ---------- | ----------- | --- | ------ |
| √          | √           | √   | √      |

## 基本使用

- 通过 `options` 传入树形结构数据，通过 `v-model` 绑定选中值路径数组。
- 选中叶子节点后自动确认并关闭面板。
- 在外部替换路径数组即可切换回显。例如，执行 `value.value = ['zhejiang', 'hangzhou']` 后显示 **浙江 / 杭州**，下次打开会列出杭州的区县。如需核对完整路径后再提交，保留工具栏并设置 `:is-close-on-select-leaf="false"`。

```html:line-numbers {}
<see-cascader v-model="value" :options="options" />

<script lang="ts" setup>
import { ref } from 'vue'

const value = ref<(string | number)[]>([])
const options = [
  {
    value: 'zhejiang',
    text: '浙江',
    children: [
      {
        value: 'hangzhou',
        text: '杭州',
        children: [
          { value: 'xihu', text: '西湖区' },
          { value: 'yuhang', text: '余杭区' }
        ]
      },
      {
        value: 'ningbo',
        text: '宁波',
        children: [
          { value: 'haishu', text: '海曙区' },
          { value: 'yinzhou', text: '鄞州区' }
        ]
      }
    ]
  },
  {
    value: 'jiangsu',
    text: '江苏',
    children: [
      {
        value: 'nanjing',
        text: '南京',
        children: [
          { value: 'xuanwu', text: '玄武区' },
          { value: 'gulou', text: '鼓楼区' }
        ]
      }
    ]
  }
]
</script>
```

## 懒加载

- 设置 `isLazy` 为 `true` 开启懒加载模式。
- 通过 `lazyLoad` 传入异步加载函数，函数接收当前节点，返回子选项数组。
- 选项数据中 `isLeaf` 字段标识是否为叶子节点。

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
  { value: 'zhejiang', text: '浙江', isLeaf: false },
  { value: 'jiangsu', text: '江苏', isLeaf: false }
]

async function loadChildren(node: any) {
  // 模拟异步请求
  return new Promise((resolve) => {
    setTimeout(() => {
      if (node.value === 'zhejiang') {
        resolve([
          { value: 'hangzhou', text: '杭州', isLeaf: false },
          { value: 'ningbo', text: '宁波' }
        ])
      } else {
        resolve([
          { value: 'nanjing', text: '南京' },
          { value: 'suzhou', text: '苏州' }
        ])
      }
    }, 500)
  })
}
</script>
```

## 自定义配置

- 通过 `toolbarTitle` 设置标题。
- 通过 `confirmText`、`cancelText` 自定义按钮文字。
- 设置 `isShowTab` 为 `false` 可隐藏层级 Tab 导航。
- 通过 `valueKey`、`labelKey`、`childrenKey` 自定义字段映射。

```html:line-numbers {}
<see-cascader
  v-model="value"
  :options="options"
  toolbarTitle="选择地区"
  confirmText="确定"
  cancelText="关闭"
  :isShowTab="false"
/>
```

## 禁用选项

- 在选项数据中设置 `disabled` 为 `true` 可禁用单个选项。
- 在组件上设置 `isDisabled` 可禁用整个选择器。

```html:line-numbers {}
<see-cascader v-model="value" :options="options" />
<see-cascader v-model="value" :options="options" isDisabled />

<script lang="ts" setup>
import { ref } from 'vue'

const value = ref<(string | number)[]>([])
const options = [
  {
    value: 'zhejiang',
    text: '浙江',
    children: [
      { value: 'hangzhou', text: '杭州' },
      { value: 'ningbo', text: '宁波', disabled: true }
    ]
  }
]
</script>
```

## 可清空与分隔符

- 设置 isClearable 可在触发区显示清除按钮，点击后清空选中路径并触发 onClear。
- 通过 separator 自定义触发区展示文本的分隔符（默认 ` / `）。
- 设置 isCloseOnSelectLeaf 为 false 时，选中叶子节点后不会自动确认，需手动点击确认按钮。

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


## 键盘与选项规则

- 触发区是按钮，带有 `aria-expanded` 和 `aria-disabled`。禁用或只读时不进入 Tab 顺序。层级 Tab 是 `tablist` / `tab`，带有 `aria-selected`，并使用 roving tabindex。选项区域是 `listbox`，选项是 `option`，带有 `aria-selected` 和 `aria-disabled`。只有当前层级选中且可用的选项，或没有选中项时的第一个可用选项，进入 Tab 顺序；禁用选项不进入 Tab 顺序。
- 仅 H5：在触发区按 Enter 或空格会打开面板。面板已打开时不会再次打开。清除按钮和工具栏的取消、确认也可以用 Enter 或空格操作。长按产生的重复 keydown 不会再次触发。
- 仅 H5：在选项上按 Enter 或空格会选择该项。ArrowUp 和 ArrowDown 在可用选项之间移动焦点，跳过禁用选项并循环；Home 和 End 移到第一个或最后一个可用选项。方向键只移动焦点，不改变选中项。ArrowLeft 返回上一级。
- 仅 H5：在层级 Tab 上按 Enter 或空格会切换到该层级。ArrowLeft 和 ArrowRight 切换相邻层级并循环，Home 和 End 切换到第一个或最后一个层级。
- 仅 H5：面板打开时按 Escape 会关闭面板。关闭或卸载时会移除这个监听。
- `options` 不是数组时显示空面板。根级和子级中为 `null` 或非对象的选项会被隐藏。子选项不是数组时按没有子选项处理。
- `modelValue` 是非空字符串或数字时，按只有这一级的路径处理；空字符串按空路径处理。
- `lazyLoad` 的结果不是数组时按空列表处理。结果返回时如果组件已卸载，或加载中的面板已被替换，会丢弃这次结果。

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| modelValue | 选中值路径数组（v-model）。非空字符串或数字按单级路径处理，空字符串按空路径处理 | `(string \| number)[]` | `[]` |
| options | 选项数据（树形结构）。不是数组时显示空面板；`null` 或非对象的选项会被隐藏 | `CascaderOption[]` | `[]` |
| placeholder | 占位符；为空时使用语言包：中文「请选择」，英文「Please select」 | `string` | `''` |
| isDisabled | 是否禁用 | `boolean` | `false` |
| isReadonly | 是否只读 | `boolean` | `false` |
| isShowToolbar | 是否显示顶部工具栏 | `boolean` | `true` |
| toolbarTitle | 工具栏标题 | `string` | `''` |
| confirmText | 确认按钮文字；为空时使用语言包：中文「确认」，英文「Confirm」 | `string` | `''` |
| cancelText | 取消按钮文字；为空时使用语言包：中文「取消」，英文「Cancel」 | `string` | `''` |
| valueKey | 值键名 | `string` | `'value'` |
| labelKey | 标签键名 | `string` | `'text'` |
| childrenKey | 子选项键名 | `string` | `'children'` |
| isLazy | 是否懒加载子选项 | `boolean` | `false` |
| lazyLoad | 懒加载函数。结果不是数组时按空列表处理；返回时组件已卸载或加载面板已被替换时丢弃结果 | `(node: CascaderOption) => Promise<CascaderOption[]>` | - |
| size | 尺寸 | `'small' \| 'default' \| 'large'` | `'default'` |
| isBorder | 是否显示边框 | `boolean` | `true` |
| name | 表单字段名 | `string` | `''` |
| isShowTab | 是否显示层级 Tab 导航 | `boolean` | `true` |
| isClearable | 是否显示清除按钮 | `boolean` | `false` |
| separator | 触发区选中文本分隔符 | `string` | `' / '` |
| isCloseOnSelectLeaf | 选中叶子后是否自动确认并关闭 | `boolean` | `true` |

**CascaderOption 类型定义：**

| 字段 | 说明 | 类型 | 是否必填 |
| --- | --- | --- | --- |
| value | 选项值 | `string \| number` | 是 |
| text | 选项文本 | `string` | 是 |
| disabled | 是否禁用 | `boolean` | 否 |
| isLeaf | 是否叶子节点（懒加载模式下使用） | `boolean` | 否 |
| children | 子选项列表 | `CascaderOption[]` | 否 |

### Events

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| onChange | 值变化时触发 | `value: (string \| number)[]` |
| onConfirm | 点击确认按钮时触发 | `value: (string \| number)[]` |
| onCancel | 点击取消按钮或遮罩时触发 | - |
| onClear | 点击清除按钮时触发 | - |
| onTabChange | 切换层级 Tab 时触发 | `index: number` |
| update:modelValue | `v-model` 选中路径更新 | `value: (string \| number)[]` |

### Methods

| 方法名 | 说明 | 参数 |
| --- | --- | --- |
| open | 打开面板 | - |
| close | 关闭面板 | - |
| clear | 清除选中值 | - |

