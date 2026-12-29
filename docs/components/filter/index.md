---
layout: doc
title: Filter 筛选
description: SeeYouUI seeFilter 筛选
iframeSrc: /pages/seeFilter/index
---

# Filter 筛选

底部弹出的多分组筛选面板：支持单选/多选、重置与确认，适合商品列表与搜索结果过滤。与 Dropdown 顶栏菜单互补。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  Mini  |
| :-------: | :--------: | :--: | :----: |
|     OK    |     -      |  OK  |   OK   |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-button type="primary" title="打开筛选" @click="show = true" />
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
    title: '品牌',
    type: 'single',
    options: [
      { label: 'Apple', value: 'apple' },
      { label: '华为', value: 'huawei' }
    ]
  },
  {
    name: 'tag',
    title: '标签',
    type: 'multiple',
    options: [
      { label: '热销', value: 'hot' },
      { label: '新品', value: 'new' }
    ]
  }
]
```

## 草稿与确认

各分组用唯一的 `name` 保存草稿。选项按 `options` 数组的顺序显示，勾选状态由 `value` 决定。上例中即使调换“热销”和“新品”的顺序，`tag: ['hot']` 仍会勾选“热销”。

如果用 getter 提供 `value`，请在一次渲染内返回同一个字符串或数字。行标识、选中样式和 `aria-pressed` 会分别读取它。值随读取次数变化会导致界面与读屏提示不一致。

切换多选标签时，当前列表以外的已选值会保留。点击重置只把草稿清空为 `{ brand: null, tag: [] }` 并触发 `onReset`。点击确认后才会更新 `values`、触发 `onConfirm` 并关闭面板。

演示页希望重置后立即生效，因此在 `onReset` 回调中执行 `values.value = draft`。若要等到确认时再应用，请像上面的示例一样只记录草稿。

## 键盘与无效值

- 关闭按钮、可用选项、重置和确认可以获得焦点。禁用选项的 `tabindex` 为 `-1`，不进入 Tab 顺序。
- 仅 H5：在可用选项、重置、确认或关闭按钮上按 Enter 或空格会切换选项，或执行重置、确认、关闭，并阻止空格滚动页面。长按产生的重复 keydown 不会再次触发。面板内按 Escape 会关闭面板。
- `groups` 不是数组时不渲染分组。为 `null` 或非对象的分组会被忽略。分组的 `options` 不是数组时按空列表处理，为 `null` 或非对象的选项会被忽略。
- `modelValue` 不是对象时，草稿按空值处理。
- 单选分组的值如果是数组，只把第一个值显示为选中。多选分组的值如果是标量，视为选中这一项；再选择其他选项时，这个标量会保留并和新选项一起组成数组。

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| show | 是否显示（v-model:show） | boolean | false |
| title | 标题 | string | 筛选 |
| groups | 筛选项分组 | FilterGroup[] | [] |
| model-value | 选中值（v-model） | FilterValues | — |
| reset-text | 重置文案 | string | 重置 |
| confirm-text | 确认文案 | string | 确认 |
| z-index | 层级 | number | 1001 |
| duration | 动画时长 | number | 300 |
| is-close-on-click-overlay | 点击遮罩关闭 | boolean | true |
| is-round | 圆角 | boolean | true |
| is-safe-area | 安全区 | boolean | true |
| aria-label | 无障碍标签 | string | empty |

### FilterGroup

| 字段 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| name | 结果 key | string | — |
| title | 分组标题 | string | — |
| type | 单选 / 多选 | single / multiple | single |
| options | 选项 | FilterOption[] | — |

### FilterOption

| 字段 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| label | 展示文案 | string | — |
| value | 选项值 | string \| number | — |
| isDisabled | 是否禁用。为 true 时点击不会切换选中状态 | boolean | — |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:show | 显隐变化 | boolean |
| update:modelValue | 确认后同步值 | FilterValues |
| on-confirm | 点击确认 | FilterValues |
| on-reset | 点击重置 | FilterValues |
| on-open | 打开 | — |
| on-close | 关闭 | — |

### Methods

| 方法名 | 说明 |
|--------|------|
| open | 打开 |
| close | 关闭 |
| reset | 重置草稿 |

### Slots

| 插槽名 | 说明 |
|--------|------|
| default | 面板内选项列表之后的自定义内容 |

## 无障碍

根节点 `role=dialog`；选项 `role=button` + `aria-pressed`。
