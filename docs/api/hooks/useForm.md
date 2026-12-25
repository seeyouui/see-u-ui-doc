---
layout: doc
outline: deep
title: useForm
titleTemplate: SeeYouUI - useForm
description: SeeYouUI 组件库 useForm Hook
iframeSrc: /pages/index/index
---

# 表单管理（useForm）

> `useForm` 是一个用于表单管理的 Vue 组合式函数，提供表单数据绑定、校验、重置等能力。
>
> 它能帮助你轻松处理：表单数据管理、表单校验、字段联动、表单重置等常见场景。
>
> > 此 API 源码：[GitHub](https://github.com/seeyouui/see-u-ui/blob/main/uni_modules/see-u-ui/utils/hooks/useForm/index.ts)

## 使用方式

```vue
<template>
  <seeForm ref="formRef" :model="formData" :rules="rules">
    <seeFormItem label="用户名" prop="username">
      <seeInput v-model="formData.username" placeholder="请输入用户名" />
    </seeFormItem>
    <seeFormItem label="邮箱" prop="email">
      <seeInput v-model="formData.email" placeholder="请输入邮箱" />
    </seeFormItem>
    <seeFormItem>
      <seeButton type="primary" @click="handleSubmit">提交</seeButton>
      <seeButton @click="handleReset">重置</seeButton>
    </seeFormItem>
  </seeForm>
</template>

<script setup>
import { reactive } from 'vue';
import { useForm } from 'see-u-ui';

const formData = reactive({
  username: '',
  email: '',
});

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  email: [{ required: true, message: '请输入邮箱', trigger: 'blur' }],
};

const { validate, resetFields, clearValidate } = useForm({
  model: formData,
  rules,
});

const handleSubmit = async () => {
  const result = await validate();
  if (result.valid) {
    console.log('校验通过', formData);
  } else {
    console.log('校验失败', result.errors);
  }
};

const handleReset = () => {
  resetFields();
};
</script>
```

## 参数说明

`useForm(options)` 接收一个配置对象作为参数：

| 参数名 | 说明 | 类型 | 默认值 |
| ------ | ---- | ---- | ------ |
| model | 表单数据对象（必填） | `Record<string, unknown>` | - |
| rules | 校验规则 | `Record<string, FormRule \| FormRule[]>` | `{}` |
| labelPosition | 标签位置 | `'left' \| 'right' \| 'top'` | `'right'` |
| labelWidth | 标签宽度 | `string \| number` | `'auto'` |
| isDisabled | 是否禁用整组 | `boolean` | `false` |
| isReadonly | 是否只读整组 | `boolean` | `false` |
| isRequiredAsterisk | 是否显示必填星号 | `boolean` | `true` |
| isShowMessage | 是否显示校验错误信息 | `boolean` | `true` |
| isInline | 是否行内模式 | `boolean` | `false` |
| size | 尺寸 | `'small' \| 'default' \| 'large'` | `'default'` |

## 返回值说明

`useForm` 返回一个包含表单操作方法的对象：

| 方法名 | 说明 | 参数 | 返回值 |
| ------ | ---- | ---- | ------ |
| validate | 对整个表单进行校验 | - | `Promise<ValidateResult>` |
| validateField | 对部分字段进行校验 | `props: string \| string[]` | `Promise<ValidateResult>` |
| resetFields | 把字段恢复为调用 `useForm` 时保存的初始值，并清除对应的校验状态和错误信息。调用时 model 中不存在的字段不会被改写 | `props?: string \| string[]` | `void` |
| clearValidate | 清除表单校验信息 | `props?: string \| string[]` | `void` |
| scrollToField | 滚动到指定表单字段。仅 H5 会查找 `[data-field]` 并平滑滚动到中间；小程序和 App 端不执行任何操作 | `prop: string` | `void` |
| getFieldsValue | 获取表单所有字段值的副本。通过 `JSON.parse(JSON.stringify(...))` 深拷贝，值为 `undefined` 的字段和函数会被丢掉，`Date` 会变成字符串。序列化失败时返回 model 本身的引用，并打印警告 | - | `Record<string, unknown>` |
| setFieldsValue | 设置表单字段值。只写入 model 中已经存在的 key，传入的其他 key 会被忽略 | `values: Record<string, unknown>` | `void` |
| fields | 已注册的表单项实例列表 | - | `Ref<FormItemInstance[]>` |
| formContext | 提供给子字段的表单上下文，包含 model、rules、props、addField、removeField 和 getRules | - | `FormContext` |

## FormRule 类型

| 属性 | 说明 | 类型 |
| ---- | ---- | ---- |
| required | 是否必填 | `boolean` |
| message | 错误提示 | `string` |
| trigger | 校验触发方式 | `'blur' \| 'change' \| ('blur' \| 'change')[]` |
| min | 最小值 / 最小长度 | `number` |
| max | 最大值 / 最大长度 | `number` |
| len | 精确长度 | `number` |
| pattern | 正则 | `RegExp` |
| enum | 枚举值，值必须是其中之一 | `unknown[]` |
| type | 值类型 | `'string' \| 'number' \| 'boolean' \| 'array' \| 'object' \| 'date' \| 'url' \| 'email'` |
| validator | 自定义同步校验 | `(value: unknown, rule: FormRule) => boolean \| string` |
| asyncValidator | 自定义异步校验 | `(value: unknown, rule: FormRule) => Promise<boolean \| string>` |
| whitespace | 当前实现不会产生额外效果。纯空白字符串在前面的空值判断中已被视为空：必填时按必填失败处理，非必填时会跳过后续规则，因此不会执行到这条空白检查 | `boolean` |

## ValidateResult 类型

`validate` 和 `validateField` 返回 `Promise<ValidateResult>`，校验失败时不会抛出异常。

| 属性 | 说明 | 类型 |
| ---- | ---- | ---- |
| valid | 是否通过 | `boolean` |
| errors | 校验错误列表 | `ValidateError[]` |
| errorFields | 按字段名分组的错误 | `Record<string, ValidateError[]>` |
