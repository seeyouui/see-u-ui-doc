---
layout: doc
outline: deep
title: Form 表单
titleTemplate: SeeYouUI - Form 表单
description: SeeYouUI 组件库 seeForm 组件
iframeSrc: /pages/seeForm/index
---

# Form 表单

> 表单组件用于数据收集、校验和提交，支持同步/异步校验、联动校验、重置等功能。由 `seeForm` 和 `seeFormItem` 组成。

## 平台差异说明

| App(vue) | App(nvue) | H5 | 小程序 |
| :------: | :-------: | :-: | :----: |
|    √     |     √     |  √  |   √    |

## 基本使用

表单组件需要配合 `seeFormItem` 使用，通过 `model` 绑定表单数据对象。

```html:line-numbers {}
<template>
  <seeForm :model="formData">
    <seeFormItem label="用户名" field="username">
      <seeInput v-model="formData.username" placeholder="请输入用户名" />
    </seeFormItem>
    <seeFormItem label="密码" field="password">
      <seeInput v-model="formData.password" type="password" placeholder="请输入密码" />
    </seeFormItem>
  </seeForm>
</template>

<script setup>
import { reactive } from 'vue'

const formData = reactive({
  username: '',
  password: ''
})
</script>
```

## 批量渲染表单项

为每个表单项指定唯一的 `field`，并在 `model` 和 `rules` 中使用相同的属性名。把字段名也用作 `key`，这样调整顺序后，输入框和校验提示仍对应原来的字段。

```html:line-numbers {}
<template>
  <see-form :model="formData">
    <see-form-item v-for="name in names" :key="name" :field="name" :label="name">
      <see-input v-model="formData[name]" />
    </see-form-item>
  </see-form>
</template>

<script setup>
import { reactive } from 'vue'

const names = ['联系人', '电话', '邮箱']
const formData = reactive({ 联系人: '', 电话: '', 邮箱: '' })
</script>
```

## 表单校验

通过 `rules` 属性配置校验规则，支持 `required`、`pattern`、`min`、`max`、`len`、`enum`、`type` 等内置规则，也支持自定义 `validator`。

```html:line-numbers {}
<template>
  <seeForm ref="formRef" :model="formData" :rules="rules">
    <seeFormItem label="用户名" field="username">
      <seeInput v-model="formData.username" placeholder="请输入用户名" />
    </seeFormItem>
    <seeFormItem label="邮箱" field="email">
      <seeInput v-model="formData.email" placeholder="请输入邮箱" />
    </seeFormItem>
    <seeFormItem>
      <seeButton type="primary" @click="handleSubmit">提交</seeButton>
    </seeFormItem>
  </seeForm>
</template>

<script setup>
import { reactive, ref } from 'vue'

const formRef = ref(null)
const formData = reactive({
  username: '',
  email: ''
})

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 2, max: 20, message: '长度在 2 到 20 个字符', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }
  ]
}

const handleSubmit = async () => {
  const { valid, errors } = await formRef.value.validate()
  if (!valid) {
    console.log(errors)
    return
  }
  console.log('校验通过', formData)
}
</script>
```

将 `field` 设为 `model` 的顶层键，例如 `email`。普通校验失败时，`validate()` 返回的 Promise 仍会正常完成。提交前先检查 `valid`，失败详情在 `errors` 中。若只需校验邮箱，调用 `await formRef.value.validateField('email')` 即可。只有整表校验会触发 `validate` 事件。

## 异步校验

支持通过 `asyncValidator` 进行异步校验，例如检查用户名是否已存在。

```html:line-numbers {}
<script setup>
const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    {
      asyncValidator: async (value) => {
        // 模拟异步校验。返回 false 或字符串表示失败，返回 true 表示通过
        await new Promise((resolve) => setTimeout(resolve, 1000))
        if (value === 'admin') {
          return '用户名已存在'
        }
        return true
      },
      trigger: 'blur'
    }
  ]
}
</script>
```

## 重置和清除校验

通过 `resetFields` 方法重置表单字段值，通过 `clearValidate` 方法清除校验信息。

```html:line-numbers {}
<template>
  <seeForm ref="formRef" :model="formData" :rules="rules">
    <seeFormItem label="用户名" field="username">
      <seeInput v-model="formData.username" />
    </seeFormItem>
    <seeFormItem>
      <seeButton type="primary" @click="handleSubmit">提交</seeButton>
      <seeButton @click="handleReset">重置</seeButton>
      <seeButton @click="handleClear">清除校验</seeButton>
    </seeFormItem>
  </seeForm>
</template>

<script setup>
import { reactive, ref } from 'vue'

const formRef = ref(null)
const formData = reactive({ username: '' })
const rules = { username: { required: true } }
const handleSubmit = () => formRef.value.validate()
const handleReset = () => {
  formRef.value?.resetFields()
}

const handleClear = () => {
  formRef.value?.clearValidate()
}
</script>
```

## Label 位置

通过 `labelPosition` 属性设置标签位置，支持 `left`、`right`、`top` 三种模式。

```html:line-numbers {}
<template>
  <seeRadioGroup v-model="labelPosition">
    <seeRadio label="left">左对齐</seeRadio>
    <seeRadio label="right">右对齐</seeRadio>
    <seeRadio label="top">顶部对齐</seeRadio>
  </seeRadioGroup>

  <seeForm :model="formData" :label-position="labelPosition">
    <seeFormItem label="用户名">
      <seeInput v-model="formData.username" />
    </seeFormItem>
    <seeFormItem label="邮箱">
      <seeInput v-model="formData.email" />
    </seeFormItem>
  </seeForm>
</template>

<script setup>
import { reactive, ref } from 'vue'

const formData = reactive({ username: '', email: '' })
const labelPosition = ref('right')
</script>
```

## 登录表单

完整的登录表单示例，包含表单校验和提交。

```html:line-numbers {}
<template>
  <seeForm ref="loginFormRef" :model="loginForm" :rules="loginRules" label-width="0">
    <seeFormItem field="username">
      <seeInput
        v-model="loginForm.username"
        prefix-icon="user"
        placeholder="请输入用户名"
      />
    </seeFormItem>
    <seeFormItem field="password">
      <seeInput
        v-model="loginForm.password"
        type="password"
        prefix-icon="lock"
        placeholder="请输入密码"
        is-show-password
      />
    </seeFormItem>
    <seeFormItem field="remember">
      <seeCheckbox v-model="loginForm.remember">记住密码</seeCheckbox>
    </seeFormItem>
    <seeFormItem>
      <seeButton type="primary" style="width: 100%" @click="handleLogin">
        登录
      </seeButton>
    </seeFormItem>
  </seeForm>
</template>

<script setup>
import { reactive, ref } from 'vue'

const loginFormRef = ref(null)
const loginForm = reactive({
  username: '',
  password: '',
  remember: false
})

const loginRules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
}

const handleLogin = async () => {
  const { valid } = await loginFormRef.value.validate()
  if (!valid) return
  // 在这里提交登录请求
}
</script>
```

## API

### Form Props

| 参数名 | 说明 | 类型 | 默认值 | 可选值 | 平台差异 |
| ------ | ---- | ---- | ------ | ------ | -------- |
| model | 表单数据对象（必填） | Record&lt;string, unknown&gt; | - | - | - |
| rules | 校验规则 | Record&lt;string, FormRule \| FormRule[]&gt; | {} | - | - |
| labelPosition | 标签位置 | string | 'right' | 'left' / 'right' / 'top' | - |
| labelWidth | 标签宽度。数字会拼上 `rpx`；字符串原样使用 | string \| number | 'auto' | - | - |
| isDisabled | 是否禁用整组 | boolean | false | - | - |
| isReadonly | 是否只读整组 | boolean | false | - | - |
| isRequiredAsterisk | 是否显示必填星号 | boolean | true | - | - |
| isShowMessage | 是否显示校验错误信息 | boolean | true | - | - |
| isInline | 是否行内模式 | boolean | false | - | - |
| size | 尺寸 | string | 'default' | 'small' / 'default' / 'large' | - |

### FormItem Props

| 参数名 | 说明 | 类型 | 默认值 | 可选值 | 平台差异 |
| ------ | ---- | ---- | ------ | ------ | -------- |
| field | 表单域字段名（用于校验与重置） | string | '' | - | - |
| label | 标签文本 | string | '' | - | - |
| labelWidth | 标签宽度（覆盖 Form 级别设置）。数字会拼上 `rpx`；字符串原样使用 | string \| number | - | - | - |
| labelPosition | 标签位置（覆盖 Form 级别设置） | string | - | 'left' / 'right' / 'top' | - |
| isDisabled | 是否禁用该项 | boolean | false | - | - |
| isReadonly | 是否只读该项 | boolean | false | - | - |
| rules | 该字段的校验规则（覆盖 Form 级别设置） | FormRule \| FormRule[] | - | - | - |
| isShowMessage | 是否显示校验错误信息 | boolean | - | - | - |
| isRequired | 是否必填（覆盖自动检测） | boolean | - | - | - |

### 禁用与只读的联动

Form 的 `isDisabled` 和 `isReadonly` 会传给注入了 Form 上下文的控件。Radio 与 RadioGroup 会继承 Form 的 `isDisabled`，但不会继承 Form 的 `isReadonly`；RadioGroup 只读取自身的 `isReadonly`。

FormItem 不会向子控件提供上下文。FormItem 的 `isDisabled` 只给该项加上 `is-disabled`（`opacity: 0.6` 且 `pointer-events: none`）。FormItem 的 `isReadonly` 只给该项加上 `is-readonly` 类，不会让内部控件进入只读。

### Form Expose 方法

| 方法名 | 说明 | 参数 | 返回值 |
| ------ | ---- | ---- | ------ |
| validate | 对整个表单进行校验，不接收 callback | - | Promise&lt;ValidateResult&gt; |
| validateField | 对部分字段进行校验，不接收 callback | fields: string \| string[] | Promise&lt;ValidateResult&gt; |
| resetFields | 重置表单字段值 | fields?: string \| string[] | void |
| clearValidate | 清除表单校验信息 | fields?: string \| string[] | void |
| scrollToField | 滚动到指定表单字段 | field: string | void |
| getFieldsValue | 获取表单所有字段值 | - | Record&lt;string, unknown&gt; |
| setFieldsValue | 设置表单字段值 | values: Record&lt;string, unknown&gt; | void |

### FormItem Expose 方法与状态

| 属性 / 方法 | 说明 | 类型 |
| ----------- | ---- | ---- |
| field | 当前表单项字段名 | `string` |
| validateStatus | 当前校验状态 | `Ref<'success' \| 'error' \| 'validating' \| ''>` |
| validateMessage | 当前校验错误信息 | `Ref<string>` |
| validate | 校验当前字段 | `(trigger?: string) => Promise<ValidateResult>` |
| resetField | 重置当前字段值与校验状态 | `() => void` |
| clearValidate | 清除当前字段校验状态 | `() => void` |

### FormItem Slots

| 插槽名 | 说明 |
| ------ | ---- |
| default | 表单项内容 |
| label | 自定义标签。仅在设置了 `label`，或 Form 的 `labelPosition` 为 `top` 时渲染 |
| error | 自定义错误信息。仅在显示错误信息且校验状态为 error 时渲染 |

### FormRule 类型

| 参数名 | 说明 | 类型 |
| ------ | ---- | ---- |
| required | 是否必填 | boolean |
| message | 错误提示信息 | string |
| type | 字段类型 | 'string' \| 'number' \| 'boolean' \| 'array' \| 'object' \| 'date' \| 'url' \| 'email' |
| trigger | 触发方式，也可以是数组 | 'blur' \| 'change' \| ('blur' \| 'change')[] |
| min | 最小长度/值 | number |
| max | 最大长度/值 | number |
| len | 长度 | number |
| enum | 枚举值 | unknown[] |
| pattern | 正则表达式。带 `g` 或 `y` 标志时，每次校验都从字符串开头开始，保留原正则的 `lastIndex`。多个字段可以共用同一条规则 | RegExp |
| validator | 自定义同步校验。参数是 `(value, rule)`。返回 `false` 表示失败并使用 `message`；返回字符串表示失败并使用该字符串；返回 `true` 表示通过 | `(value: unknown, rule: FormRule) => boolean \| string` |
| asyncValidator | 自定义异步校验。参数是 `(value, rule)`，返回 `Promise<boolean \| string>`，结果含义与 `validator` 相同。抛出异常时，优先使用 `message`，否则使用异常信息 | `(value: unknown, rule: FormRule) => Promise<boolean \| string>` |
| whitespace | 当前实现不会产生额外效果。纯空白字符串在前面的空值判断中已被视为空：必填时按必填失败处理，非必填时会跳过后续规则，因此不会执行到这条空白检查 | boolean |
