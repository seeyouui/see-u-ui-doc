---
layout: doc
outline: deep
title: InputTag 标签输入框
titleTemplate: SeeYouUI - InputTag 标签输入框
description: SeeYouUI 组件库 seeInputTag 多标签输入框组件
iframeSrc: /pages/seeInputTag/index
---

# InputTag 标签输入框

多标签输入框，支持通过回车、分隔符（如逗号）或失焦自动生成标签，支持退格删除、去重、数量上限、自定义校验与快捷推荐标签。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 基础用法

通过 `v-model` 绑定字符串数组，输入后按回车、逗号或失焦即可添加标签；开启 `is-clearable` 支持一键清空。

```vue
<template>
  <see-input-tag v-model="tags" is-clearable />
</template>

<script setup>
import { ref } from 'vue'
const tags = ref(['Vue', 'uni-app'])
</script>
```

## 数量上限与快捷推荐

通过 `max` 限制最大标签数，通过 `suggestions` 提供快捷备选标签（已选中的会自动隐藏）。

```vue
<template>
  <see-input-tag
    v-model="tags"
    :max="4"
    :suggestions="['Vue3', 'TypeScript', 'uni-app', 'SCSS', 'Vite']"
  />
</template>
```

## 标签样式与尺寸

通过 `tag-type` 切换标签色系，通过 `size` 控制输入框尺寸。

```vue
<template>
  <see-input-tag v-model="tags" tag-type="success" size="small" />
  <see-input-tag v-model="tags" tag-type="warning" size="large" />
</template>
```

## 禁用与只读

```vue
<template>
  <see-input-tag :model-value="['Readonly']" is-readonly />
  <see-input-tag :model-value="['Disabled']" is-disabled />
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| modelValue | `string[]` | `[]` | 标签数组（v-model） |
| placeholder | `string` | `''` | 占位文字（默认读取国际化配置） |
| size | `'small' \| 'default' \| 'large'` | `'default'` | 输入框尺寸 |
| tagType | `'primary' \| 'success' \| 'warning' \| 'error' \| 'info'` | `'primary'` | 标签色系 |
| max | `number` | `0` | 最大标签数量（`<=0` 表示不限制） |
| maxLength | `number` | `0` | 单个标签最大字符数（`<=0` 表示不限制） |
| delimiter | `string` | `','` | 触发拆分的分隔符，为空时不拆分 |
| isSaveOnBlur | `boolean` | `true` | 失焦时是否自动提交当前输入 |
| isAllowDuplicate | `boolean` | `false` | 是否允许重复标签 |
| isTrim | `boolean` | `true` | 是否自动去除首尾空白 |
| isClearable | `boolean` | `false` | 是否显示一键清空按钮 |
| isDisabled | `boolean` | `false` | 是否禁用 |
| isReadonly | `boolean` | `false` | 是否只读 |
| suggestions | `string[]` | `[]` | 快捷推荐标签列表 |
| validate | `(value: string) => boolean` | `-` | 自定义校验函数，返回 `false` 阻止添加 |
| ariaLabel | `string` | `''` | 容器无障碍标签 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| update:modelValue | `(value: string[])` | v-model 更新 |
| onChange | `(value: string[])` | 标签列表变化 |
| onAdd | `(tag: string, value: string[])` | 新增标签时触发 |
| onRemove | `(tag: string, index: number, value: string[])` | 移除标签时触发 |
| onClear | `-` | 清空全部标签时触发 |
| onExceed | `(tag: string, max: number)` | 超出 `max` 限制时触发 |
| onDuplicate | `(tag: string)` | 重复标签被拦截时触发 |
| onFocus | `-` | 输入框聚焦 |
| onBlur | `-` | 输入框失焦 |

## Slots

| 插槽名 | 参数 | 说明 |
|--------|------|------|
| tag | `{ tag: string, index: number, remove: () => void }` | 自定义单个标签渲染 |

## Expose

| 方法名 | 签名 | 说明 |
|--------|------|------|
| focus | `() => void` | 聚焦输入框 |
| blur | `() => void` | 失焦输入框 |
| clear | `() => void` | 清空所有标签 |
| addTag | `(raw: string) => boolean` | 编程式添加标签，返回是否成功 |

---

### 跨平台说明

- 输入框的键盘确认（`confirm`）在各端都会提交当前输入并生成标签，失焦也会提交。
- H5 端按 Enter 会提交当前输入；输入为空时按 Backspace 会删除最后一个标签。这两项按键处理包在 `#ifdef H5` 中，App 与小程序端不处理。
