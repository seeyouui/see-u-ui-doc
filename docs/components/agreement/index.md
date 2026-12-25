---
layout: doc
outline: deep
title: Agreement 协议勾选
titleTemplate: SeeYouUI - Agreement 协议勾选
description: SeeYouUI 组件库 seeAgreement 协议勾选组件
iframeSrc: /pages/seeAgreement/index
---

# Agreement 协议勾选

协议勾选行：复选框 + 前缀文案 + 可点击的协议链接，支持 `shake` 提示未勾选，常用于登录、注册与下单确认。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-agreement
    v-model="agreed"
    :links="[{ text: '《用户协议》' }, { text: '《隐私政策》' }]"
    @onLinkClick="onLink"
  />
</template>
```

## 未勾选时抖动提示

```vue
<template>
  <see-agreement ref="agreeRef" v-model="agreed" :links="[{ text: '《用户协议》' }]" />
  <see-button @click="submit">提交</see-button>
</template>

<script setup>
import { ref } from 'vue'
const agreed = ref(false)
const agreeRef = ref()
const submit = () => {
  if (!agreed.value) agreeRef.value?.shake()
}
</script>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| modelValue | `boolean` | `false` | 是否已勾选（v-model） |
| prefix | `string` | `''` | 前缀文案；为空时使用语言包：中文「我已阅读并同意」，英文「I have read and agree to 」 |
| links | `AgreementLink[]` | `[]` | 协议链接列表（`{ text, value? }`） |
| separator | `string` | `''` | 链接之间的分隔符；为空时使用语言包：中文「、」，英文「 and 」 |
| suffix | `string` | `''` | 后缀文案 |
| checkedColor | `string` | `''` | 勾选颜色 |
| isDisabled | `boolean` | `false` | 是否禁用 |
| ariaLabel | `string` | `''` | 无障碍标签；为空时由前缀文案、各链接文案与后缀文案中的非空项以空格拼接而成 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| update:modelValue | `(value: boolean)` | 勾选状态变化（v-model） |
| onChange | `(value: boolean)` | 勾选状态变化 |
| onLinkClick | `(link: AgreementLink, index: number)` | 点击协议链接（不会切换勾选） |

## Expose

| 名称 | 类型 | 说明 |
|------|------|------|
| toggle | `() => void` | 切换勾选状态 |
| shake | `() => void` | 抖动提示（未勾选时调用） |

::: info 键盘操作
H5 端复选框可通过 Tab 聚焦（`tabindex` 为 `0`，禁用时为 `-1`，不进入 Tab 顺序）。聚焦后按空格或回车可切换勾选状态，空格不会滚动页面。键盘切换与点击一样会触发 `update:modelValue` 和 `onChange`。
:::
