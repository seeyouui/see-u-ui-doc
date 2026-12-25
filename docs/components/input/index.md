---
layout: doc
outline: deep
title: Input 输入框
titleTemplate: SeeYouUI - Input 输入框
description: SeeYouUI 组件库 seeInput 组件
iframeSrc: /pages/seeInput/index
---

# Input 输入框

> 输入框组件用于通过键盘输入内容，是最基础的表单域包装。支持文本、密码、数字等多种输入类型。

## 平台差异说明

| App(vue) | App(nvue) | H5 | 小程序 |
| :------: | :-------: | :-: | :----: |
|    √     |     √     |  √  |   √    |

## 基本使用

```html:line-numbers {}
<template>
  <seeInput v-model="value" placeholder="请输入内容" />
</template>

<script setup>
import { ref } from 'vue'

const value = ref('')
</script>
```

## 输入类型

通过 `type` 属性设置输入类型，支持 `text`、`number`、`password`、`digit`、`tel`、`idcard`。

`type` 为 `number` 或 `digit` 时，只有完整且可解析的数值才会以数字对外更新；空字符串、`-`、以小数点结尾的中间态，以及 `01`、`1.0` 这类转成数字后再转回字符串会变化的输入，仍以字符串更新。输入框会保留这些中间态的显示。

```html:line-numbers {}
<template>
  <seeInput v-model="textValue" type="text" placeholder="文本输入" />
  <seeInput v-model="numberValue" type="number" placeholder="数字输入" />
  <seeInput v-model="passwordValue" type="password" placeholder="密码输入" />
  <seeInput v-model="digitValue" type="digit" placeholder="整数输入" />
  <seeInput v-model="telValue" type="tel" placeholder="电话输入" />
</template>

<script setup>
import { ref } from 'vue'

const textValue = ref('')
const numberValue = ref('')
const passwordValue = ref('')
const digitValue = ref('')
const telValue = ref('')
</script>
```

## 密码输入

设置 `type="password"` 可创建密码输入框，配合 `isShowPassword` 属性可切换密码可见性。

```html:line-numbers {}
<template>
  <seeInput
    v-model="password"
    type="password"
    placeholder="请输入密码"
    is-show-password
  />
</template>

<script setup>
import { ref } from 'vue'

const password = ref('')
</script>
```

## 清除按钮

设置 `isClearable` 属性可显示清除按钮，一键清空输入内容。

```html:line-numbers {}
<template>
  <seeInput
    v-model="value"
    placeholder="可清除的输入框"
    is-clearable
  />
</template>

<script setup>
import { ref } from 'vue'

const value = ref('可清除的内容')
</script>
```

## 字数统计

设置 `isShowWordLimit` 属性可显示字数统计，需配合 `maxlength` 使用。

```html:line-numbers {}
<template>
  <seeInput
    v-model="value"
    placeholder="请输入内容"
    maxlength="20"
    is-show-word-limit
  />
</template>

<script setup>
import { ref } from 'vue'

const value = ref('')
</script>
```

## 前缀和后缀图标

通过 `prefixIcon` 和 `suffixIcon` 属性设置前缀和后缀图标。

```html:line-numbers {}
<template>
  <seeInput
    v-model="value"
    prefix-icon="search"
    placeholder="搜索内容"
  />
  <seeInput
    v-model="value"
    suffix-icon="calendar"
    placeholder="选择日期"
  />
</template>
```

## 插槽方式

使用 `prefix` 和 `suffix` 插槽自定义前缀和后缀内容。

```html:line-numbers {}
<template>
  <seeInput v-model="value" placeholder="请输入网址">
    <template #prefix>
      <text>https://</text>
    </template>
    <template #suffix>
      <text>.com</text>
    </template>
  </seeInput>
</template>
```

## 格式化输入

通过 `formatter` 属性对输入内容进行格式化，例如手机号、银行卡号等。

```html:line-numbers {}
<template>
  <seeInput
    v-model="phone"
    type="tel"
    placeholder="请输入手机号"
    :formatter="formatPhone"
    maxlength="13"
  />
</template>

<script setup>
import { ref } from 'vue'

const phone = ref('')

const formatPhone = (value) => {
  // 手机号格式化：xxx xxxx xxxx
  const cleaned = value.replace(/\D/g, '')
  const match = cleaned.match(/^(\d{3})(\d{0,4})(\d{0,4})$/)
  if (match) {
    return [match[1], match[2], match[3]].filter(Boolean).join(' ')
  }
  return cleaned
}
</script>
```

## 不同尺寸

通过 `size` 属性设置输入框尺寸，支持 `small`、`default`、`large`。

```html:line-numbers {}
<template>
  <seeInput v-model="value" size="small" placeholder="小尺寸" />
  <seeInput v-model="value" size="default" placeholder="默认尺寸" />
  <seeInput v-model="value" size="large" placeholder="大尺寸" />
</template>
```

## 禁用和只读

通过 `isDisabled` 和 `isReadonly` 属性设置禁用和只读状态。

```html:line-numbers {}
<template>
  <seeInput v-model="value" is-disabled placeholder="禁用状态" />
  <seeInput v-model="value" is-readonly placeholder="只读状态" />
</template>
```

## 无边框模式

设置 `isBorder` 为 `false` 可隐藏输入框边框。

```html:line-numbers {}
<template>
  <seeInput v-model="value" :is-border="false" placeholder="无边框输入框" />
</template>
```

## API

### Props

| 参数名 | 说明 | 类型 | 默认值 | 可选值 | 平台差异 |
| ------ | ---- | ---- | ------ | ------ | -------- |
| modelValue | 绑定值（`v-model`）。`null`、`undefined` 或 `NaN` 时显示为空，不会显示 `NaN` | string \| number | '' | - | - |
| type | 输入类型 | string | 'text' | 'text' / 'number' / 'password' / 'digit' / 'tel' / 'idcard' | - |
| placeholder | 占位符；为空时使用语言包：中文「请输入」，英文「Please enter」 | string | '' | - | - |
| isDisabled | 是否禁用 | boolean | false | - | - |
| isReadonly | 是否只读 | boolean | false | - | - |
| isClearable | 是否显示清除按钮 | boolean | false | - | - |
| maxlength | 最大输入长度。`NaN`、无穷大或不大于 0 时不限制（默认 `-1`）；小数向下取整。对 `number`、`digit` 以及使用 `formatter` 时同样按字符数截断 | number | -1 | - | - |
| isShowWordLimit | 是否显示字数统计 | boolean | false | - | - |
| prefixIcon | 前缀图标 | string | '' | - | - |
| suffixIcon | 后缀图标 | string | '' | - | - |
| size | 尺寸 | string | 'default' | 'small' / 'default' / 'large' | - |
| isBorder | 是否显示边框 | boolean | true | - | - |
| isFocus | 是否自动聚焦 | boolean | false | - | - |
| inputStyle | 自定义输入框内联样式 | `CSSProperties` | `{}` | - | - |
| name | 表单字段名 | string | '' | - | - |
| formatter | 输入格式化函数。返回 `null` 或 `undefined` 时显示空字符串；抛错时显示原始值 | `(value: string) => string` | - | - | - |
| parser | 格式化内容解析函数 | `(value: string) => string` | - | - | - |
| isShowPassword | 是否显示密码切换按钮 | boolean | false | - | - |
| autocomplete | 原生自动完成属性 | string | 'off' | - | 仅 H5 |

### Events

| 事件名 | 说明 | 回调参数 | 平台差异说明 |
| ------ | ---- | -------- | ------------ |
| onInput | 输入时触发 | `(value: string \| number) => void` | - |
| onFocus | 获取焦点时触发 | `(event: InputEvent) => void` | - |
| onBlur | 失去焦点时触发 | `(event: InputEvent) => void` | - |
| onClear | 点击清除按钮时触发 | `() => void` | - |
| onChange | 值改变时触发（失焦后） | `(value: string \| number) => void` | - |
| onConfirm | 点击键盘完成/确认按钮时触发 | `(value: string \| number) => void` | 小程序键盘确认 |
| onKeyboardHeightChange | 键盘高度变化时触发 | `(height: number) => void` | 小程序 / App |
| update:modelValue | `v-model` 绑定值更新 | `(value: string \| number) => void` | - |

### InputEvent

`onFocus` 和 `onBlur` 原样转发输入框的聚焦或失焦事件。

| 字段 | 说明 |
|------|------|
| detail.value | 当前输入值 |

### Slots

| 插槽名 | 说明 |
| ------ | ---- |
| prefix | 输入框头部内容 |
| suffix | 输入框尾部内容 |

### Expose

通过 `ref` 可访问组件实例暴露的方法与表单校验状态：

| 属性 / 方法 | 说明 | 类型 |
| ----------- | ---- | ---- |
| focus | 手动聚焦输入框 | `() => void` |
| blur | 手动失焦输入框 | `() => void` |
| validateStatus | 当前表单校验状态 | `Ref<'success' \| 'error' \| 'validating' \| ''>` |
| validateMessage | 当前表单校验提示信息 | `Ref<string>` |

### 跨平台说明

- **H5**：支持 `autocomplete` 属性控制浏览器自动填充；`type="password"` 搭配 `isShowPassword` 可切换明文/密文显示。
- **微信小程序 / App**：支持 `onKeyboardHeightChange` 监听软键盘高度变化；`type="idcard"` / `type="digit"` 会拉起系统对应的数字/身份证键盘。

## 操作按钮

清除按钮和密码切换按钮是 `role="button"`，`tabindex` 为 `0`，并带有无障碍标签：清除为「清除」，密码切换在隐藏时为「显示密码」、显示时为「隐藏密码」。密码切换按钮在密码可见时 `aria-pressed` 为 `true`，否则为 `false`。

H5 上，聚焦这些按钮后按 Enter 或 Space 会清除或切换密码可见性，并阻止 Space 滚动页面；重复的 keydown 会被忽略。按下这些按钮时会阻止输入框失焦，因此清除按钮不会在点击前被移除。

输入框自身或父级 Form 处于禁用或只读时，清除和密码切换都不会执行。
