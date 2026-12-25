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

## 键盘与选中规则

- 每个可用按钮可以获得焦点，并带有 `aria-pressed`。禁用的按钮和整组禁用时的按钮不进入 Tab 顺序。
- 仅 H5：按 Enter 或空格会切换当前按钮，并阻止空格的默认滚动。长按产生的重复 keydown 不会再次激活。
- 多选时，传入的标量选中值会计入 `max`。达到 `max` 后再选择其他按钮不会加入。
- 组件卸载后的点击、键盘操作和 `clear` 不会再生效。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| modelValue | `string \| number \| Array<string \| number>` | `-` | 选中值；多选时为数组（v-model）。多选时如果传入的不是数组，标量值视为只选中该项，`null`、`undefined` 或空字符串视为未选中。单选时如果传入数组，只把第一个值显示为选中 |
| options | `CheckButtonOption[]` | `[]` | 选项列表。不是数组（如 null）时按空列表处理；为 null 或非对象的选项会隐藏 |
| isMultiple | `boolean` | `false` | 是否多选 |
| max | `number` | `0` | 多选最多可选数量（`<=0` 不限制） |
| size | `'small' \| 'default' \| 'large'` | `'default'` | 尺寸 |
| isBlock | `boolean` | `false` | 是否占满整行并均分 |
| isRound | `boolean` | `false` | 是否圆角胶囊样式 |
| isDisabled | `boolean` | `false` | 是否禁用整组 |
| ariaLabel | `string` | `''` | 无障碍标签；为空时使用语言包：中文「选项按钮组」，英文「Check button group」 |

## CheckButtonOption

| 字段 | 类型 | 说明 |
|------|------|------|
| value | `string \| number` | 选项值 |
| label | `string` | 显示文案 |
| isDisabled | `boolean` | 是否禁用该项。为 true 时点击或键盘激活不会切换选中，该项也不进入 Tab 顺序 |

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
