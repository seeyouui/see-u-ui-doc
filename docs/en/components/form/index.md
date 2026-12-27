---
layout: doc
outline: deep
title: Form
titleTemplate: SeeYouUI - Form
description: SeeYouUI Component Library seeForm component
iframeSrc: /pages/seeForm/index
---

# Form

> Form component is used for data collection, validation and submission. It supports sync/async validation, linked validation, reset and other features. Composed of `seeForm` and `seeFormItem`.

## Platform Compatibility

| App(vue) | App(nvue) | H5 | Mini Program |
| :------: | :-------: | :-: | :----------: |
|    √     |     √     |  √  |      √       |

## Basic Usage

Form component needs to be used with `seeFormItem`. Bind the form data object via `model`.

```html:line-numbers {}
<template>
  <seeForm :model="formData">
    <seeFormItem label="Username" field="username">
      <seeInput v-model="formData.username" placeholder="Please enter username" />
    </seeFormItem>
    <seeFormItem label="Password" field="password">
      <seeInput v-model="formData.password" type="password" placeholder="Please enter password" />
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

## Rendering a list of fields

Give each item a unique `field` that matches a property in `model` and any corresponding rule in `rules`. Use the field name as the Vue `key` so that inputs and validation messages stay with their fields when you reorder them.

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

const names = ['contact', 'phone', 'email']
const formData = reactive({ contact: '', phone: '', email: '' })
</script>
```

## Form Validation

Configure validation rules via the `rules` property. Supports built-in rules like `required`, `pattern`, `min`, `max`, `len`, `enum`, `type`, as well as custom `validator`.

```html:line-numbers {}
<template>
  <seeForm ref="formRef" :model="formData" :rules="rules">
    <seeFormItem label="Username" field="username">
      <seeInput v-model="formData.username" placeholder="Please enter username" />
    </seeFormItem>
    <seeFormItem label="Email" field="email">
      <seeInput v-model="formData.email" placeholder="Please enter email" />
    </seeFormItem>
    <seeFormItem>
      <seeButton type="primary" @click="handleSubmit">Submit</seeButton>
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
    { required: true, message: 'Please enter username', trigger: 'blur' },
    { min: 2, max: 20, message: 'Length should be 2 to 20 characters', trigger: 'blur' }
  ],
  email: [
    { required: true, message: 'Please enter email', trigger: 'blur' },
    { type: 'email', message: 'Please enter a valid email address', trigger: 'blur' }
  ]
}

const handleSubmit = async () => {
  const { valid, errors } = await formRef.value.validate()
  if (!valid) {
    console.log(errors)
    return
  }
  console.log('Validation passed', formData)
}
</script>
```

Set `field` to a top-level key of `model`, such as `email`. A validation failure still resolves the promise from `validate()`. Check `valid` before submitting and read the details in `errors`. To check just the email address, use `await formRef.value.validateField('email')`. Only full-form validation emits the `validate` event.

## Async Validation

Supports async validation via `asyncValidator`, for example checking if a username already exists.

```html:line-numbers {}
<script setup>
const rules = {
  username: [
    { required: true, message: 'Please enter username', trigger: 'blur' },
    {
      asyncValidator: async (value) => {
        // Simulate async validation. Return false or a string to fail, or true to pass
        await new Promise((resolve) => setTimeout(resolve, 1000))
        if (value === 'admin') {
          return 'Username already exists'
        }
        return true
      },
      trigger: 'blur'
    }
  ]
}
</script>
```

## Reset and Clear Validation

Reset form field values via `resetFields` method, and clear validation messages via `clearValidate` method.

```html:line-numbers {}
<template>
  <seeForm ref="formRef" :model="formData" :rules="rules">
    <seeFormItem label="Username" field="username">
      <seeInput v-model="formData.username" />
    </seeFormItem>
    <seeFormItem>
      <seeButton type="primary" @click="handleSubmit">Submit</seeButton>
      <seeButton @click="handleReset">Reset</seeButton>
      <seeButton @click="handleClear">Clear Validation</seeButton>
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

## Label Position

Set label position via `labelPosition` property, supporting `left`, `right` and `top` modes.

```html:line-numbers {}
<template>
  <seeRadioGroup v-model="labelPosition">
    <seeRadio label="left">Left Aligned</seeRadio>
    <seeRadio label="right">Right Aligned</seeRadio>
    <seeRadio label="top">Top Aligned</seeRadio>
  </seeRadioGroup>

  <seeForm :model="formData" :label-position="labelPosition">
    <seeFormItem label="Username">
      <seeInput v-model="formData.username" />
    </seeFormItem>
    <seeFormItem label="Email">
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

## Login Form

A complete login form example with validation and submission.

```html:line-numbers {}
<template>
  <seeForm ref="loginFormRef" :model="loginForm" :rules="loginRules" label-width="0">
    <seeFormItem field="username">
      <seeInput
        v-model="loginForm.username"
        prefix-icon="user"
        placeholder="Please enter username"
      />
    </seeFormItem>
    <seeFormItem field="password">
      <seeInput
        v-model="loginForm.password"
        type="password"
        prefix-icon="lock"
        placeholder="Please enter password"
        is-show-password
      />
    </seeFormItem>
    <seeFormItem field="remember">
      <seeCheckbox v-model="loginForm.remember">Remember password</seeCheckbox>
    </seeFormItem>
    <seeFormItem>
      <seeButton type="primary" style="width: 100%" @click="handleLogin">
        Login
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
  username: [{ required: true, message: 'Please enter username', trigger: 'blur' }],
  password: [{ required: true, message: 'Please enter password', trigger: 'blur' }]
}

const handleLogin = async () => {
  const { valid } = await loginFormRef.value.validate()
  if (!valid) return
  // Submit the login request here
}
</script>
```

## API

### Form Props

| Parameter | Description | Type | Default | Platform |
| --------- | ----------- | ---- | ------- | -------- |
| model | Form data object (required) | Record&lt;string, unknown&gt; | - | - |
| rules | Validation rules | Record&lt;string, FormRule \| FormRule[]&gt; | {} | - |
| labelPosition | Label position | string | 'right' | - |
| labelWidth | Label width. A number is suffixed with `rpx`; a string is used as-is | string \| number | 'auto' | - |
| isDisabled | Whether to disable the entire form | boolean | false | - |
| isReadonly | Whether the entire form is readonly | boolean | false | - |
| isRequiredAsterisk | Whether to show required asterisk | boolean | true | - |
| isShowMessage | Whether to show validation error messages | boolean | true | - |
| isInline | Whether to use inline mode | boolean | false | - |
| size | Size | string | 'default' | - |

### FormItem Props

| Parameter | Description | Type | Default | Optional Values | Platform |
| --------- | ----------- | ---- | ------- | --------------- | -------- |
| field | Form field name (used for validation and reset) | string | '' | - | - |
| label | Label text | string | '' | - | - |
| labelWidth | Label width (overrides Form setting). A number is suffixed with `rpx`; a string is used as-is | string \| number | - | - | - |
| labelPosition | Label position (overrides Form setting) | string | - | 'left' / 'right' / 'top' | - |
| isDisabled | Whether this item is disabled | boolean | false | - | - |
| isReadonly | Whether this item is readonly | boolean | false | - | - |
| rules | Validation rules for this field (overrides Form setting) | FormRule \| FormRule[] | - | - | - |
| isShowMessage | Whether to show validation error messages | boolean | - | - | - |
| isRequired | Whether required (overrides automatic rule detection) | boolean | - | - | - |

### Disabled and readonly inheritance

Form `isDisabled` and `isReadonly` are inherited by controls that inject the Form context. Radio and RadioGroup inherit Form `isDisabled`, but they do not inherit Form `isReadonly`. RadioGroup only reads its own `isReadonly`.

FormItem does not provide context to child controls. FormItem `isDisabled` only adds `is-disabled` on that item (`opacity: 0.6` and `pointer-events: none`). FormItem `isReadonly` only adds the `is-readonly` class on that item and does not make the inner control readonly.

### Form Expose Methods

| Method | Description | Parameters | Return Value |
| ------ | ----------- | ---------- | ------------ |
| validate | Validate the entire form. Does not accept a callback | - | Promise&lt;ValidateResult&gt; |
| validateField | Validate specific fields. Does not accept a callback | fields: string \| string[] | Promise&lt;ValidateResult&gt; |
| resetFields | Reset form field values | fields?: string \| string[] | void |
| clearValidate | Clear form validation messages | fields?: string \| string[] | void |
| scrollToField | Scroll to the specified form field | field: string | void |
| getFieldsValue | Get all form field values | - | Record&lt;string, unknown&gt; |
| setFieldsValue | Set form field values | values: Record&lt;string, unknown&gt; | void |

### FormItem Expose

| Property / Method | Description | Type |
| ----------------- | ----------- | ---- |
| field | Current form item field name | `string` |
| validateStatus | Current validation status | `Ref<'success' \| 'error' \| 'validating' \| ''>` |
| validateMessage | Current validation error message | `Ref<string>` |
| validate | Validate this field | `(trigger?: string) => Promise<ValidateResult>` |
| resetField | Reset this field value and validation state | `() => void` |
| clearValidate | Clear this field validation state | `() => void` |

### FormItem Slots

| Slot | Description |
| ---- | ----------- |
| default | Form item content |
| label | Custom label. Rendered only when `label` is set, or when Form `labelPosition` is `top` |
| error | Custom error message. Rendered only when error messages are shown and the validation status is error |

### FormRule Type

| Parameter | Description | Type |
| --------- | ----------- | ---- |
| required | Whether the field is required | boolean |
| message | Error message | string |
| type | Field type | 'string' \| 'number' \| 'boolean' \| 'array' \| 'object' \| 'date' \| 'url' \| 'email' |
| trigger | Trigger method, or an array of trigger methods | 'blur' \| 'change' \| ('blur' \| 'change')[] |
| min | Minimum length/value | number |
| max | Maximum length/value | number |
| len | Length | number |
| enum | Enum values | unknown[] |
| pattern | Regular expression. With `g` or `y`, each validation starts at the beginning of the string and leaves the original `lastIndex` unchanged. Fields can share the same rule | RegExp |
| validator | Custom synchronous validator. Called as `(value, rule)`. Returning `false` fails and uses `message`; returning a string fails and uses that string; returning `true` passes | `(value: unknown, rule: FormRule) => boolean \| string` |
| asyncValidator | Custom asynchronous validator. Called as `(value, rule)` and returns `Promise<boolean \| string>`, with the same result meaning as `validator`. If it throws, `message` is used when set; otherwise the error message is used | `(value: unknown, rule: FormRule) => Promise<boolean \| string>` |
| whitespace | Currently has no additional effect. A whitespace-only string is already treated as empty by the earlier empty check: if the field is required it fails as required, and if it is not required later rules are skipped, so this whitespace check is not reached | boolean |
