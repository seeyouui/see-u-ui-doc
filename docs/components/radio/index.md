---
layout: doc
outline: deep
title: Radio 单选框
titleTemplate: SeeYouUI - Radio 单选框
description: SeeYouUI 组件库 seeRadio 组件
iframeSrc: /pages/seeRadio/index
---

# Radio 单选框

> 单选框组件用于在多个选项中进行单选，支持单独使用或配合 RadioGroup 使用。

## 平台差异说明

| App(vue) | App(nvue) | H5 | 小程序 |
| :------: | :-------: | :-: | :----: |
|    √     |     √     |  √  |   √    |

## 独立使用

`seeRadio` 支持独立使用，无需包裹在 `seeRadioGroup` 中，直接通过 `v-model` 绑定选中状态。

```html:line-numbers {}
<template>
  <seeRadio v-model="selected" label="option1">选项一</seeRadio>
  <seeRadio v-model="selected" label="option2">选项二</seeRadio>
  <seeRadio v-model="selected" label="option3">选项三</seeRadio>

  <text>选中值：{{ selected }}</text>
</template>

<script setup>
import { ref } from 'vue'

const selected = ref('option1')
</script>
```

## 基本使用

使用 `seeRadioGroup` 组件包裹多个 `seeRadio`，通过 `v-model` 绑定选中的值。

```html:line-numbers {}
<template>
  <seeRadioGroup v-model="selected">
    <seeRadio label="option1">选项一</seeRadio>
    <seeRadio label="option2">选项二</seeRadio>
    <seeRadio label="option3">选项三</seeRadio>
  </seeRadioGroup>

  <text>选中值：{{ selected }}</text>
</template>

<script setup>
import { ref } from 'vue'

const selected = ref('option1')
</script>
```

## 行内排列

设置 `isInline` 属性为 `true` 可使单选框行内排列。

```html:line-numbers {}
<template>
  <seeRadioGroup v-model="selected" is-inline>
    <seeRadio label="option1">选项一</seeRadio>
    <seeRadio label="option2">选项二</seeRadio>
    <seeRadio label="option3">选项三</seeRadio>
  </seeRadioGroup>
</template>

<script setup>
import { ref } from 'vue'

const selected = ref('option1')
</script>
```

## 不同尺寸

通过 `size` 属性设置单选框尺寸，支持 `small`、`default`、`large`。

```html:line-numbers {}
<template>
  <seeRadioGroup v-model="selected" size="small">
    <seeRadio label="option1">小尺寸</seeRadio>
    <seeRadio label="option2">小尺寸</seeRadio>
  </seeRadioGroup>

  <seeRadioGroup v-model="selected" size="default">
    <seeRadio label="option1">默认尺寸</seeRadio>
    <seeRadio label="option2">默认尺寸</seeRadio>
  </seeRadioGroup>

  <seeRadioGroup v-model="selected" size="large">
    <seeRadio label="option1">大尺寸</seeRadio>
    <seeRadio label="option2">大尺寸</seeRadio>
  </seeRadioGroup>
</template>
```

## 边框模式

设置 `isBorder` 属性为 `true` 可显示边框样式。

```html:line-numbers {}
<template>
  <seeRadioGroup v-model="selected" is-border>
    <seeRadio label="option1">选项一</seeRadio>
    <seeRadio label="option2">选项二</seeRadio>
    <seeRadio label="option3">选项三</seeRadio>
  </seeRadioGroup>
</template>

<script setup>
import { ref } from 'vue'

const selected = ref('')
</script>
```

## 禁用状态

在单个选项或整组上设置 `is-disabled` 即可禁用。建议组内每个 `label` 都唯一。组件用 `===` 匹配选中值，`:label="1"` 对应数字 `1`，`label="1"` 对应字符串 `'1'`。

```html:line-numbers {}
<template>
  <see-radio-group v-model="delivery">
    <see-radio :label="1">标准配送</see-radio>
    <see-radio :label="2" is-disabled>加急配送</see-radio>
    <see-radio :label="3">门店自提</see-radio>
  </see-radio-group>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const delivery = ref(1)
</script>
```

在 H5 上按 Tab 进入这组单选框，焦点落在“标准配送”。按右方向键会跳过已禁用的“加急配送”，选中“门店自提”，`delivery` 变为 `3`。

## 只读状态

在组上设置 `is-readonly` 可展示当前选中项，用户无法修改选择。

```html:line-numbers {}
<template>
  <seeRadioGroup v-model="selected" is-readonly>
    <seeRadio label="option1">选项一</seeRadio>
    <seeRadio label="option2">选项二</seeRadio>
    <seeRadio label="option3">选项三</seeRadio>
  </seeRadioGroup>
</template>
```

## 自定义颜色

通过 `checkedColor` 属性设置选中时的颜色。

```html:line-numbers {}
<template>
  <seeRadioGroup v-model="selected" checked-color="#07c160">
    <seeRadio label="option1">选项一</seeRadio>
    <seeRadio label="option2">选项二</seeRadio>
    <seeRadio label="option3">选项三</seeRadio>
  </seeRadioGroup>
</template>
```

## 表单中使用

在表单中使用单选框，配合 `name` 属性。

```html:line-numbers {}
<template>
  <seeForm :model="formData">
    <seeFormItem label="性别" prop="gender">
      <seeRadioGroup v-model="formData.gender" name="gender">
        <seeRadio label="male">男</seeRadio>
        <seeRadio label="female">女</seeRadio>
        <seeRadio label="other">其他</seeRadio>
      </seeRadioGroup>
    </seeFormItem>
  </seeForm>
</template>

<script setup>
import { reactive } from 'vue'

const formData = reactive({
  gender: 'male'
})
</script>
```

## 键盘与可聚焦状态

- 独立使用的单选框可聚焦，`tabindex` 为 `0`。禁用或只读时 `tabindex` 为 `-1`。
- 每组最多有一个选项进入 Tab 顺序。按注册顺序，优先选择与 `v-model` 匹配的首个可用项作为焦点。没有匹配项时，焦点落在首个可用项，绑定值保持不变。全组禁用或只读时，Tab 跳过整组。
- 只读时（包括来自 RadioGroup 或父级 Form 的只读）会标记 `aria-readonly`。禁用或只读时会标记 `aria-disabled`。
- 仅 H5：按 Enter 或空格会选中当前项。空格会阻止默认的页面滚动。长按产生的重复 keydown 不会再次选中。在 Group 中，通过键盘再次选择已选中项时不会重复触发 Group 更新。
- 仅 H5，且在 RadioGroup 中：方向键在可用项之间移动并选中，跳过禁用或只读项，并在首尾循环。Home 跳到第一个可用项，End 跳到最后一个可用项。焦点会移到新选中的项。
- 组件卸载后的点击和键盘操作不会再选中。

## API

### Radio Props

| 参数名 | 说明 | 类型 | 默认值 | 可选值 | 平台差异 |
| ------ | ---- | ---- | ------ | ------ | -------- |
| modelValue | 绑定值（独立使用时） | string \| number \| boolean | `''` | - | - |
| label | 选项的值 | string \| number \| boolean | `''` | - | - |
| isDisabled | 是否禁用 | boolean | false | - | - |
| size | 尺寸 | string | 'default' | 'small' / 'default' / 'large' | - |
| isBorder | 是否显示边框 | boolean | false | - | - |
| checkedColor | 选中时的颜色 | string | '' | - | - |
| name | 表单字段名 | string | '' | - | - |

### RadioGroup Props

| 参数名 | 说明 | 类型 | 默认值 | 可选值 | 平台差异 |
| ------ | ---- | ---- | ------ | ------ | -------- |
| modelValue | 绑定值 | string \| number \| boolean | `''` | - | - |
| isDisabled | 是否禁用 | boolean | false | - | - |
| isReadonly | 是否只读 | boolean | false | - | - |
| size | 尺寸 | string | 'default' | 'small' / 'default' / 'large' | - |
| isBorder | 是否显示边框 | boolean | false | - | - |
| isInline | 是否行内排列 | boolean | true | - | - |
| checkedColor | 选中时的颜色 | string | '' | - | - |
| name | 表单字段名 | string | '' | - | - |

### Events

| 事件名 | 说明 | 类型 | 默认值 | 可选值 | 平台差异说明 |
| ------ | ---- | ---- | ------ | ------ | ------------ |
| onChange | 值变化时触发 | (value: string \| number \| boolean) => void | - | - | - |
| update:modelValue | `v-model` 绑定值更新 | (value: string \| number \| boolean) => void | - | - | - |

### Slots

| 插槽名 | 说明 |
| ------ | ---- |
| default | Radio 的标签内容，未提供时显示 `label`；RadioGroup 的默认插槽放置子 Radio |
