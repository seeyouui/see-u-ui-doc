---
layout: doc
outline: deep
title: AmountInput 金额输入
titleTemplate: SeeYouUI - AmountInput 金额输入
description: SeeYouUI 组件库 seeAmountInput 金额输入组件
iframeSrc: /pages/seeAmountInput/index
---

# AmountInput 金额输入

金额输入框。默认打开内置的 `SeeNumberKeyboard`（decimal 模式），支持货币符号、小数位数、最大/最小值与清空。值为字符串，只接受数字和一个小数点。

## 基础用法

```vue
<template>
  <see-amount-input v-model="amount" is-clearable />
</template>
```

## 货币符号与最大值

```vue
<template>
  <see-amount-input v-model="amount" currency="$" :max="99.99" :decimals="2" />
</template>
```

## 输入规则

- 小数点在空值时写成 `0.`；已有小数点或 `decimals <= 0` 时忽略小数点。
- 当前值为 `0` 时再输入数字，会替换这个 `0`。
- 小数位数超过 `decimals` 时忽略该次输入。
- 超出 `max` 时改为 `max` 的字符串；低于 `min` 时改为 `min` 的字符串。`max` / `min` 为空字符串、`null`、`undefined`、`NaN`、无穷大、非数字或负数时不限制。
- 外部传入的 `modelValue` 会规范化后显示：去掉非数字字符，只保留第一个小数点，并去掉多余前导零（`007` 变为 `7`，`00.5` 变为 `0.5`，单独的 `0` 和 `0.x` 保留）。以小数点开头时前面补 `0`。`null`、`undefined`、`NaN` 或无穷大显示为空。删除和确认使用这个规范化后的值。
- `decimals` 为 `null`、空字符串、`NaN`、无穷大或负数时按 `2` 处理，小数会向下取整。
- 禁用和只读会继承父级 Form。
- `isReadonly` 时仍可点开键盘，除非同时 `isDisabled`；只读或禁用时不改值。
- 关闭键盘时触发 `onBlur` 和 `onConfirm`。

## 键盘与无障碍

输入区域带有 `role="textbox"`、`aria-disabled` 和 `aria-readonly`。未禁用时 `tabindex` 为 `0`，禁用时为 `-1`。清空按钮带有 `role="button"` 和 `tabindex="0"`。

H5 下，在输入区域按 Enter 或 Space 会打开键盘；在清空按钮上按 Enter 或 Space 会清空。Space 不会滚动页面，按键重复（`repeat`）会被忽略。H5 上同一次清空若同时触发 `tap` 和 `click`，50ms 内只处理一次。键盘已经打开时再次打开不会重复触发 `onFocus`。

占位文字为空时使用语言包：中文「请输入金额」，英文「Enter amount」。键盘标题为空时：中文「输入金额」，英文「Enter amount」。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| modelValue / v-model | `string` | `''` | 金额字符串。显示前会去掉非数字字符和多余小数点，并去掉多余前导零 |
| currency | `string` | `'¥'` | 货币符号 |
| decimals | `number` | `2` | 小数位数上限。无效或负数回退为 `2`，小数向下取整 |
| max | `string \| number` | `''` | 最大值；空字符串、无效值或负数表示不限制 |
| min | `string \| number` | `''` | 最小值；空字符串、无效值或负数表示不限制 |
| placeholder | `string` | `''` | 占位文字；为空时使用语言包 |
| size | `'small' \| 'default' \| 'large'` | `'default'` | 尺寸 |
| isDisabled | `boolean` | `false` | 是否禁用。父级 Form 禁用时也会禁用 |
| isReadonly | `boolean` | `false` | 是否只读；仍可点开数字键盘，除非同时禁用。父级 Form 只读时也会只读 |
| isClearable | `boolean` | `false` | 是否显示清空 |
| isKeyboard | `boolean` | `true` | 是否内置底部数字键盘（decimal 模式） |
| keyboardTitle | `string` | `''` | 键盘标题；为空时使用语言包 |
| ariaLabel | `string` | `''` | 无障碍标签；为空时使用占位文字 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| update:modelValue | `(value: string)` | v-model 更新 |
| onChange | `(value: string)` | 金额变化 |
| onFocus | - | 打开键盘时触发 |
| onBlur | - | 键盘关闭时触发 |
| onClear | - | 清空时触发 |
| onConfirm | `(value: string)` | 键盘关闭时触发，参数为当前值 |

## Expose

| 方法名 | 签名 | 说明 |
|--------|------|------|
| openKeyboard | `() => void` | 打开数字键盘；禁用或 `isKeyboard=false` 时不打开 |
| closeKeyboard | `() => void` | 关闭数字键盘 |
| clear | `() => void` | 清空；禁用或只读时不执行 |
