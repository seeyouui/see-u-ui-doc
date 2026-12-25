---
layout: doc
outline: deep
title: useForm
titleTemplate: SeeYouUI - useForm
description: SeeYouUI Component Library useForm Hook
iframeSrc: /pages/index/index
---

# Form Management（useForm）

> `useForm` is a Vue Composition API hook for form management, providing form data binding, validation, reset and other capabilities.
>
> It helps you easily handle common scenarios such as: form data management, form validation, field linkage, and form reset.
>
> > Source code: [GitHub](https://github.com/seeyouui/see-u-ui/blob/main/uni_modules/see-u-ui/utils/hooks/useForm/index.ts)

## Usage

```vue
<template>
  <see-form ref="formRef" :model="formData" :rules="rules">
    <see-form-item label="Username" field="username">
      <see-input v-model="formData.username" placeholder="Enter username" />
    </see-form-item>
    <see-form-item label="Email" field="email">
      <see-input v-model="formData.email" placeholder="Enter email" />
    </see-form-item>
    <see-form-item>
      <see-button type="primary" @click="handleSubmit">Submit</see-button>
      <see-button @click="handleReset">Reset</see-button>
    </see-form-item>
  </see-form>
</template>

<script setup>
import { reactive } from 'vue'
import { useForm } from 'see-u-ui'

const formData = reactive({
  username: '',
  email: ''
})

const rules = {
  username: [{ required: true, message: 'Username is required', trigger: 'blur' }],
  email: [{ required: true, message: 'Email is required', trigger: 'blur' }]
}

const { validate, resetFields, clearValidate } = useForm({
  model: formData,
  rules
})

const handleSubmit = async () => {
  const result = await validate()
  if (result.valid) {
    console.log('Validation passed', formData)
  } else {
    console.log('Validation failed', result.errors)
  }
}

const handleReset = () => {
  resetFields()
}
</script>
```

## Options

`useForm(options)` accepts a configuration object as parameter:

| Parameter | Description | Type | Default |
| --------- | ----------- | ---- | ------- |
| model | Form data object (required) | `Record<string, unknown>` | - |
| rules | Validation rules | `Record<string, FormRule \| FormRule[]>` | `{}` |
| labelPosition | Label position | `'left' \| 'right' \| 'top'` | `'right'` |
| labelWidth | Label width | `string \| number` | `'auto'` |
| isDisabled | Disable the entire form | `boolean` | `false` |
| isReadonly | Set the entire form to readonly | `boolean` | `false` |
| isRequiredAsterisk | Show required asterisk | `boolean` | `true` |
| isShowMessage | Show validation error messages | `boolean` | `true` |
| isInline | Inline mode | `boolean` | `false` |
| size | Size | `'small' \| 'default' \| 'large'` | `'default'` |

## Return Value

`useForm` returns an object containing form operation methods:

| Method | Description | Parameters | Return Value |
| ------ | ----------- | ---------- | ------------ |
| validate | Validate the entire form | - | `Promise<ValidateResult>` |
| validateField | Validate specified fields | `fields: string \| string[]` | `Promise<ValidateResult>` |
| resetFields | Restore fields to the initial values saved when `useForm` was called, and clear the matching validation status and messages. A field that was not in the model at that time is left unchanged | `fields?: string \| string[]` | `void` |
| clearValidate | Clear validation messages | `fields?: string \| string[]` | `void` |
| scrollToField | Scroll to the specified field. Only H5 finds the `[data-field]` element and smooth-scrolls it to the center. On mini programs and App it does nothing | `field: string` | `void` |
| getFieldsValue | Get a copy of all field values. It deep-copies with `JSON.parse(JSON.stringify(...))`, so fields whose value is `undefined` and functions are dropped, and a `Date` becomes a string. If serialization fails, it returns the model reference itself and logs a warning | - | `Record<string, unknown>` |
| setFieldsValue | Set field values. Only keys that already exist on the model are written; any other key is ignored | `values: Record<string, unknown>` | `void` |
| fields | Registered form item instances | - | `Ref<FormItemInstance[]>` |
| formContext | Form context provided to child fields, including model, rules, props, addField, removeField, and getRules | - | `FormContext` |

## FormRule Type

| Property | Description | Type |
| -------- | ----------- | ---- |
| required | Whether the field is required | `boolean` |
| message | Error message | `string` |
| trigger | Validation trigger | `'blur' \| 'change' \| ('blur' \| 'change')[]` |
| min | Minimum value / length | `number` |
| max | Maximum value / length | `number` |
| len | Exact length | `number` |
| pattern | Regex pattern | `RegExp` |
| enum | Allowed values; the value must be one of them | `unknown[]` |
| type | Value type | `'string' \| 'number' \| 'boolean' \| 'array' \| 'object' \| 'date' \| 'url' \| 'email'` |
| validator | Custom sync validator | `(value: unknown, rule: FormRule) => boolean \| string` |
| asyncValidator | Custom async validator | `(value: unknown, rule: FormRule) => Promise<boolean \| string>` |
| whitespace | Currently has no additional effect. A whitespace-only string is already treated as empty by the earlier empty check: if the field is required it fails as required, and if it is not required later rules are skipped, so this whitespace check is not reached | `boolean` |

## ValidateResult Type

| Property | Description | Type |
| -------- | ----------- | ---- |
| valid | Whether validation passed | `boolean` |
| errors | List of validation errors | `ValidateError[]` |
| errorFields | Errors grouped by field name | `Record<string, ValidateError[]>` |
