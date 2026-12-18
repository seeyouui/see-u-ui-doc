---
layout: doc
outline: deep
title: CheckButton 可选按钮组
titleTemplate: SeeYouUI - CheckButton 可选按钮组
description: SeeYouUI 组件库 seeCheckButton 可选按钮组组件
iframeSrc: /pages/seeCheckButton/index
---

# CheckButton 可选按钮组

单选/多选标签按钮组，适合筛选、快捷选项与表单标签选择。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 基础用法（单选）

```vue
<template>
  <see-check-button v-model="value" :options="options" is-round />
</template>
```

## 多选与上限

```vue
<template>
  <see-check-button v-model="values" :options="options" is-multiple :max="3" />
</template>
```

## 均分占满

```vue
<template>
  <see-check-button v-model="value" :options="options" is-block />
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| modelValue | `string \| number \| Array<string \| number>` | `-` | 选中值；多选时为数组（v-model） |
| options | `CheckButtonOption[]` | `[]` | 选项列表 |
| isMultiple | `boolean` | `false` | 是否多选 |
| max | `number` | `0` | 多选最多可选数量（`<=0` 不限制） |
| size | `'small' \| 'default' \| 'large'` | `'default'` | 尺寸 |
| isBlock | `boolean` | `false` | 是否占满整行并均分 |
| isRound | `boolean` | `false` | 是否圆角胶囊样式 |
| isDisabled | `boolean` | `false` | 是否禁用整组 |
| ariaLabel | `string` | `''` | 无障碍标签；为空时使用语言包：中文「选项按钮组」，英文「Check button group」 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| update:modelValue | `(value)` | v-model 更新 |
| onChange | `(value, option)` | 选中变化 |

## Slots

| 插槽名 | 参数 | 说明 |
|--------|------|------|
| option | `{ option, active }` | 自定义选项渲染 |

## Expose

| 方法名 | 签名 | 说明 |
|--------|------|------|
| clear | `() => void` | 清空选中 |
