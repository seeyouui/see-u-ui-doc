---
layout: doc
outline: deep
title: PasswordStrength 密码强度
titleTemplate: SeeYouUI - PasswordStrength 密码强度
description: SeeYouUI 组件库 seePasswordStrength 密码强度组件
iframeSrc: /pages/seePasswordStrength/index
---

# PasswordStrength 密码强度

根据密码长度与字符种类（大小写、数字、符号）评估强度，展示分段进度条与等级文案。常与 `SeeInput type="password"` / `SeePasswordInput` 搭配。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 基础用法

```vue
<template>
  <see-input v-model="pwd" type="password" />
  <see-password-strength :password="pwd" @onChange="onChange" />
</template>
```

## 自定义文案

```vue
<template>
  <see-password-strength :password="pwd" :labels="['较差', '一般', '不错', '优秀']" :bar-height="6" />
</template>
```

## 评分规则

- 密码为空时等级为 0，分数为 0。
- 非空密码从等级 1 起算。长度达到 6、8、12 时各加 15 分；包含小写字母、大写字母、数字时各加 15 分；包含非字母数字字符时加 20 分。分数最高为 100。
- 分数达到 85 为等级 4，达到 65 为等级 3，达到 40 为等级 2，否则为等级 1。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| password | `string` | `''` | 待评估的密码字符串 |
| labels | `string[]` | `[]` | 自定义等级文案（弱→很强，长度 4）。不是数组时使用内置文案。某一项为空或缺失时，该项使用对应的内置文案 |
| isShowLabel | `boolean` | `true` | 是否显示等级文字 |
| isShowBar | `boolean` | `true` | 是否显示进度条 |
| barHeight | `number` | `4` | 进度条高度（px） |
| ariaLabel | `string` | `''` | 无障碍标签；为空时使用语言包：中文「密码强度」，英文「Password strength」 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| onChange | `(level: 0\|1\|2\|3\|4, score: number)` | 强度变化（score 为 0–100） |

## Expose

| 属性 | 类型 | 说明 |
|------|------|------|
| level | `0\|1\|2\|3\|4` | 当前等级 |
| score | `number` | 当前分数 |
