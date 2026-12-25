---
layout: doc
outline: deep
title: Textarea 文本域
titleTemplate: SeeYouUI - Textarea 文本域
description: SeeYouUI 组件库 seeTextarea 组件
iframeSrc: /pages/seeTextarea/index
---

# Textarea 文本域

> 文本域组件用于多行文本输入，支持自动高度、字数统计、清除等功能。

## 平台差异说明

| App(vue) | App(nvue) | H5 | 小程序 |
| :------: | :-------: | :-: | :----: |
|    √     |     √     |  √  |   √    |

## 基本使用

```html:line-numbers {}
<template>
  <seeTextarea v-model="value" placeholder="请输入内容" />
</template>

<script setup>
import { ref } from 'vue'

const value = ref('')
</script>
```

## 设置行数

通过 `rows` 属性设置文本域默认显示行数。

```html:line-numbers {}
<template>
  <seeTextarea v-model="value" :rows="5" placeholder="5行高度的文本域" />
</template>

<script setup>
import { ref } from 'vue'

const value = ref('')
</script>
```

## 自动高度

设置 `isAutoHeight` 属性，文本域高度会根据内容自动调整。

```html:line-numbers {}
<template>
  <seeTextarea
    v-model="value"
    placeholder="输入内容，高度会自动调整"
    is-auto-height
  />
</template>

<script setup>
import { ref } from 'vue'

const value = ref('')
</script>
```

## 字数统计

设置 `isShowWordLimit` 属性可显示字数统计，需配合 `maxlength` 使用。

```html:line-numbers {}
<template>
  <seeTextarea
    v-model="value"
    placeholder="请输入内容"
    maxlength="200"
    is-show-word-limit
  />
</template>

<script setup>
import { ref } from 'vue'

const value = ref('')
</script>
```

## 清除按钮

设置 `isClearable` 属性可显示清除按钮，一键清空输入内容。清除按钮具有 button 语义、`aria-label` 和 `tabindex` 0。按下清除按钮时会阻止文本域失焦。H5 上，聚焦清除按钮后按 Enter 或 Space 会清除内容，并阻止 Space 滚动页面；重复的 keydown 会被忽略。

```html:line-numbers {}
<template>
  <seeTextarea
    v-model="value"
    placeholder="可清除的文本域"
    is-clearable
  />
</template>

<script setup>
import { ref } from 'vue'

const value = ref('可清除的内容')
</script>
```

## 禁用和只读

通过 `isDisabled` 和 `isReadonly` 属性设置禁用和只读状态。

```html:line-numbers {}
<template>
  <seeTextarea v-model="value" is-disabled placeholder="禁用状态" />
  <seeTextarea v-model="value" is-readonly placeholder="只读状态" />
</template>

<script setup>
import { ref } from 'vue'

const value = ref('')
</script>
```

## 不同尺寸

通过 `size` 属性设置文本域尺寸，支持 `small`、`default`、`large`。

```html:line-numbers {}
<template>
  <seeTextarea v-model="value" size="small" placeholder="小尺寸" />
  <seeTextarea v-model="value" size="default" placeholder="默认尺寸" />
  <seeTextarea v-model="value" size="large" placeholder="大尺寸" />
</template>
```

## 无边框模式

设置 `isBorder` 为 `false` 可隐藏文本域边框。

```html:line-numbers {}
<template>
  <seeTextarea v-model="value" :is-border="false" placeholder="无边框文本域" />
</template>
```

## 键盘确认键

通过 `confirmType` 属性设置键盘右下角确认键的文字。

```html:line-numbers {}
<template>
  <seeTextarea v-model="value" confirm-type="done" placeholder="确认键为'完成'" />
</template>
```

## API

### Props

| 参数名 | 说明 | 类型 | 默认值 | 可选值 | 平台差异 |
| ------ | ---- | ---- | ------ | ------ | -------- |
| modelValue | 绑定值（`v-model`）。`null`、`undefined` 或 `NaN` 视为空；数字及其他非字符串会转为字符串显示 | string | '' | - | - |
| placeholder | 占位符；为空时使用语言包：中文「请输入内容」，英文「Please enter content」 | string | '' | - | - |
| isDisabled | 是否禁用 | boolean | false | - | - |
| isReadonly | 是否只读 | boolean | false | - | - |
| maxlength | 最大输入长度（`-1` 表示不限制）。为 `NaN`、无穷大、`null` 或非正数时视为不限制；小数向下取整。输入会截断到规范化后的长度 | number | -1 | - | - |
| isShowWordLimit | 是否显示字数统计 | boolean | false | - | - |
| rows | 默认显示行数。未开启 `isAutoHeight` 时，高度按规范化后的行数乘以 24 px 设置。为 `NaN`、无穷大或小于 1 时回退为 3；小数向下取整 | number | 3 | - | - |
| isAutoHeight | 是否自动增高 | boolean | false | - | - |
| isBorder | 是否显示边框 | boolean | true | - | - |
| isFocus | 是否自动聚焦 | boolean | false | - | - |
| isClearable | 是否显示清除按钮 | boolean | false | - | - |
| size | 尺寸 | string | 'default' | 'small' / 'default' / 'large' | - |
| name | 表单字段名 | string | '' | - | - |
| inputStyle | 自定义文本域内联样式 | `CSSProperties` | `{}` | - | - |
| confirmType | 键盘右下角确认按钮文字 | string | 'return' | 'return' / 'send' / 'search' / 'next' / 'go' | 小程序 / App |

### Events

| 事件名 | 说明 | 回调参数 | 平台差异说明 |
| ------ | ---- | -------- | ------------ |
| onInput | 输入时触发 | `(value: string) => void` | - |
| onFocus | 获取焦点时触发 | `(event: TextareaInputEvent) => void` | - |
| onBlur | 失去焦点时触发 | `(event: TextareaInputEvent) => void` | - |
| onClear | 点击清除按钮时触发 | `() => void` | - |
| onChange | 值改变时触发（失焦后） | `(value: string) => void` | - |
| onConfirm | 点击键盘完成/确认按钮时触发 | `(value: string) => void` | 小程序键盘确认 |
| onKeyboardHeightChange | 键盘高度变化时触发 | `(height: number) => void` | 小程序 / App |
| onLineChange | 输入框行数变化时触发 | `(lines: number) => void` | - |
| update:modelValue | `v-model` 绑定值更新 | `(value: string) => void` | - |

### TextareaInputEvent

`onFocus` 和 `onBlur` 原样转发文本域的聚焦或失焦事件。

| 字段 | 说明 |
|------|------|
| detail.value | 当前输入值 |

### Expose

通过 `ref` 可访问组件实例暴露的方法与状态：

| 属性 / 方法 | 说明 | 类型 |
| ----------- | ---- | ---- |
| getValue | 获取当前文本值 | `() => string` |
| setValue | 以编程方式设置文本值（同步触发 `update:modelValue`） | `(value: string) => void` |
| clear | 清空当前内容 | `() => void` |
| isDisabled | 获取当前是否处于禁用状态（含 Form 继承） | `() => boolean` |
| isFocused | 获取当前是否聚焦 | `() => boolean` |
| validateStatus | 当前表单校验状态 | `Ref<'success' \| 'error' \| 'validating' \| ''>` |
| validateMessage | 当前表单校验提示信息 | `Ref<string>` |

### 跨平台说明

- **微信小程序 / App**：`confirmType` 默认为 `'return'`（换行），按需切换为 `'send'` / `'search'` 等；`onKeyboardHeightChange` 可用于动态调整底部操作栏位置。
- **H5**：`isAutoHeight` 与 `rows` 均可控制高度，建议为长文本设置合理的 `maxlength` 与 `isShowWordLimit`。
