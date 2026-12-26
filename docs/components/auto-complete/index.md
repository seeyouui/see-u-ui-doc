---
layout: doc
outline: deep
title: AutoComplete 自动补全
titleTemplate: SeeYouUI - AutoComplete 自动补全
description: SeeYouUI 组件库 seeAutoComplete 自动补全输入框组件
iframeSrc: /pages/seeAutoComplete/index
---

# AutoComplete 自动补全

自动补全输入框，支持静态候选项过滤、异步防抖联想、匹配片段高亮、H5 键盘导航与自定义选项插槽。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 基础用法（静态筛选）

`see-u-ui@1.3.3` 尚未包含自动补全。请按[安装指南](/install)引入 Git 源码。

本地筛选忽略大小写，同时匹配 `label` 和 `value`。设置 `:max-suggestions="2"` 后，组件按原顺序查找，找到两条匹配项就停止。下面的示例中输入 `v` 会显示 `Vue 3` 和 `Vite`。

```vue
<template>
  <see-auto-complete v-model="keyword" :options="options" :max-suggestions="2" is-clearable />
</template>

<script setup>
import { ref } from 'vue'
const keyword = ref('')
const options = ['Vue 3', 'TypeScript', 'uni-app', 'Vite']
</script>
```

## 异步防抖联想

通过 `fetchSuggestions` 提供异步查询，可用 `debounce` 控制请求频率。组件按返回顺序展示结果，`maxSuggestions` 只限制展示条数。要减少网络返回的数据量，请在请求中设置条数上限。

```vue
<template>
  <see-auto-complete
    v-model="keyword"
    :fetch-suggestions="fetchRemote"
    :debounce="200"
  />
</template>

<script setup>
import { ref } from 'vue'
const keyword = ref('')
const fetchRemote = (query) =>
  Promise.resolve(
    ['Vue 3', 'Vite', 'uni-app'].filter((item) =>
      item.toLowerCase().includes(query.toLowerCase())
    )
  )
</script>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| modelValue | `string` | `''` | 输入值（v-model） |
| options | `(string \| AutoCompleteOption)[]` | `[]` | 静态候选项列表 |
| fetchSuggestions | `(query: string) => AutoCompleteOptionInput[] \| Promise<...>` | `-` | 异步/同步联想查询函数（优先于 options） |
| debounce | `number` | `150` | 输入防抖间隔（ms，仅 fetchSuggestions 生效）。小于 0 时按 0 处理；为 0、空值或无法转成数字时按 0 处理 |
| isFilterLocal | `boolean` | `true` | 是否对静态 options 执行本地忽略大小写筛选 |
| isHighlight | `boolean` | `true` | 是否高亮候选文案中匹配输入的片段 |
| isTriggerOnFocus | `boolean` | `true` | 聚焦时是否立即展开候选面板 |
| maxSuggestions | `number` | `0` | 最大展示候选条数（`<=0` 表示不限制） |
| size | `'small' \| 'default' \| 'large'` | `'default'` | 尺寸 |
| placement | `'bottom' \| 'top'` | `'bottom'` | 候选面板展开方向 |
| placeholder | `string` | `''` | 占位文字（默认读取国际化配置） |
| emptyText | `string` | `''` | 无匹配结果提示文字；为空时使用语言包：中文「暂无匹配项」，英文「No matching results」 |
| loadingText | `string` | `''` | 异步加载提示文字；为空时使用语言包：中文「加载中...」，英文「Loading...」 |
| isClearable | `boolean` | `false` | 是否显示清空按钮 |
| isDisabled | `boolean` | `false` | 是否禁用 |
| isReadonly | `boolean` | `false` | 是否只读 |
| ariaLabel | `string` | `''` | 无障碍标签 |

## AutoCompleteOption

字符串候选项会转成 `{ value, label }`，且 `label` 与该字符串相同。

| 字段 | 类型 | 说明 |
|------|------|------|
| value | `string` | 选中后回填的值 |
| label | `string` | 展示文案。未传时使用 `value`。本地筛选会同时匹配 `label` 和 `value` |
| description | `string` | 辅助说明文字 |
| isDisabled | `boolean` | 是否禁用该项。为 true 时点击不会选中，也不会回填 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| update:modelValue | `(value: string)` | v-model 更新 |
| onSelect | `(option: AutoCompleteOption)` | 选中候选项 |
| onChange | `(value: string)` | 输入值变化 |
| onFocus | `-` | 获得焦点 |
| onBlur | `-` | 失去焦点 |
| onClear | `-` | 点击清空按钮 |

## Slots

| 插槽名 | 参数 | 说明 |
|--------|------|------|
| option | `{ option: AutoCompleteOption, index: number, active: boolean }` | 自定义候选项渲染 |
| empty | `-` | 自定义空状态内容 |

## Expose

| 方法名 | 签名 | 说明 |
|--------|------|------|
| open | `() => void` | 打开候选面板 |
| close | `() => void` | 关闭候选面板 |
| clear | `() => void` | 清空输入值 |

## 键盘操作

键盘导航仅在 H5 生效。ArrowDown / ArrowUp 会在面板关闭时打开候选面板，并移动到下一个或上一个未禁用选项，到达两端后循环。面板打开且已有高亮选项时，Enter 选中该选项。Escape 关闭候选面板。
