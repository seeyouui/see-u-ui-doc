---
layout: doc
outline: deep
title: NumberKeyboard 数字键盘
titleTemplate: SeeYouUI - NumberKeyboard 数字键盘
description: SeeYouUI 组件库 seeNumberKeyboard 数字键盘组件
iframeSrc: /pages/seeNumberKeyboard/index
---

# NumberKeyboard 数字键盘

底部弹出数字键盘，支持 `number` / `decimal` / `idcard` / `custom` 模式、随机数字布局、最大长度限制与安全区适配。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 基础用法

通过 `v-model:show` 控制展示，通过 `v-model` 同步输入值。

```vue
<template>
  <see-button @click="show = true">打开键盘</see-button>
  <see-number-keyboard v-model:show="show" v-model="value" title="输入金额" :max-length="12" />
</template>

<script setup>
import { ref } from 'vue'
const show = ref(false)
const value = ref('')
</script>
```

## 小数 / 身份证 / 自定义

```vue
<template>
  <see-number-keyboard v-model:show="show1" mode="decimal" is-random />
  <see-number-keyboard v-model:show="show2" mode="idcard" :max-length="18" />
  <see-number-keyboard
    v-model:show="show3"
    mode="custom"
    extra-key="."
    extra-key-value="."
  />
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| show | `boolean` | `false` | 是否展示键盘（`v-model:show`） |
| modelValue | `string` | `''` | 受控输入值（可选，用于 `maxLength` 限制） |
| mode | `'number' \| 'decimal' \| 'idcard' \| 'custom'` | `'number'` | 键盘模式 |
| extraKey | `string` | `''` | 自定义右下角额外按键文案（`mode=custom` 时生效） |
| extraKeyValue | `string` | `''` | 自定义额外按键取值（默认等于 `extraKey`） |
| isShowClose | `boolean` | `true` | 是否显示关闭按钮 |
| isShowDelete | `boolean` | `true` | 是否显示删除键 |
| isRandom | `boolean` | `false` | 是否随机打乱数字键顺序 |
| title | `string` | `''` | 标题文案 |
| deleteText | `string` | `''` | 删除键文案（默认读取国际化配置） |
| closeText | `string` | `''` | 关闭键文案（默认读取国际化配置） |
| isCloseOnClickOverlay | `boolean` | `true` | 点击遮罩是否关闭 |
| isSafeArea | `boolean` | `true` | 是否适配底部安全区 |
| maxLength | `number` | `0` | 最大输入长度（`<=0` 表示不限制） |
| ariaLabel | `string` | `''` | 无障碍标签；为空时使用 `title`，`title` 也为空时使用语言包：中文「数字键盘」，英文「Number keyboard」 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| update:show | `(show: boolean)` | 展示状态更新 |
| update:modelValue | `(value: string)` | 输入值更新 |
| onInput | `(key: string)` | 点击数字/额外按键 |
| onDelete | `-` | 点击删除键 |
| onClose | `-` | 点击关闭键或遮罩关闭 |
| onOpen | `-` | 打开完成 |
| onClosed | `-` | 关闭完成 |

## Expose

| 方法名 | 签名 | 说明 |
|--------|------|------|
| open | `() => void` | 打开键盘 |
| close | `() => void` | 关闭键盘 |
