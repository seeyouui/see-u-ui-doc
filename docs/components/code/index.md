---
layout: doc
outline: deep
title: Code 验证码输入框
titleTemplate: SeeYouUI - Code 验证码输入框
description: SeeYouUI 组件库 seeCode 组件
iframeSrc: /pages/seeCode/index
---

# Code 验证码输入框

> 用于输入验证码的组件，支持自定义长度、类型、遮罩模式、光标动画等特性。
>
> - 支持自定义验证码长度
> - 支持方框、底线、下划线等多种类型
> - 支持密码遮罩模式
> - 支持光标闪烁动画
> - 支持自定义键盘类型

::: warning 注意
该组件在不同平台上的表现可能存在细微差异，请以实际效果为准。
:::

## 平台差异说明

| App（vue） | App（nvue） | H5  | 小程序 |
| ---------- | ----------- | --- | ------ |
| √          | √           | √   | √      |

## 基本使用

- 通过 `v-model` 绑定输入值。
- 默认 4 位验证码，自动聚焦。

```html:line-numbers {}
<see-code v-model="code" @on-complete="handleComplete" />

<script lang="ts" setup>
import { ref } from 'vue';
const code = ref('');

const handleComplete = (value) => {
  console.log('验证码输入完成', value);
};
</script>
```

## 6 位验证码

- 通过 `length` 设置验证码长度，默认为 `4`。

```html:line-numbers {}
<see-code v-model="code" :length="6" @on-complete="handleComplete" />

<script lang="ts" setup>
import { ref } from 'vue';
const code = ref('');

const handleComplete = (value) => {
  console.log('验证码输入完成', value);
};
</script>
```

## 不同类型

- 通过 `type` 设置输入框样式类型，支持 `box`（方框）、`line`（底线）、`bottom`（下划线）。

```html:line-numbers {}
<see-code v-model="code1" type="box" />
<see-code v-model="code2" type="line" />
<see-code v-model="code3" type="bottom" />

<script lang="ts" setup>
import { ref } from 'vue';
const code1 = ref('');
const code2 = ref('');
const code3 = ref('');
</script>
```

## 遮罩模式

- 通过设置 `isMask` 为 `true` 启用密码遮罩模式，输入内容以圆点显示。
- 适用于验证码保密场景。

```html:line-numbers {}
<see-code v-model="code" isMask />

<script lang="ts" setup>
import { ref } from 'vue';
const code = ref('');
</script>
```

## 光标动画

- 通过设置 `isCursor` 为 `true` 启用光标闪烁动画，默认为 `false`。

```html:line-numbers {}
<see-code v-model="code" isCursor />

<script lang="ts" setup>
import { ref } from 'vue';
const code = ref('');
</script>
```

## 自定义间距

- 通过 `gap` 设置输入框之间的间距，单位为 rpx，默认为 `10`。

```html:line-numbers {}
<see-code v-model="code" :gap="20" />

<script lang="ts" setup>
import { ref } from 'vue';
const code = ref('');
</script>
```

## 输入与粘贴

- 输入内容会截取到 `length` 长度。达到 `length` 时触发 `onComplete`。
- 粘贴内容会先去掉首尾空白，再按 `keyboard` 过滤，并截取到 `length`。粘贴内容会接在已输入内容后面，合并结果再截取到 `length`，不会覆盖已输入的字符。
- 禁用或只读时，输入和粘贴都不会更新值。

## API

### Props

| 参数名 | 说明 | 类型 | 默认值 | 可选值 |
| ------ | ---- | ---- | ------ | ------ |
| modelValue | 输入值。数字会转为字符串显示，`NaN` 显示为空；`null` 或 `undefined` 视为空；数组会拼接各项（忽略 `null` 项）；其他类型视为空。`keyboard` 为 `number` 时会去掉非数字字符。超过验证码长度的值会被截断 | `string` | `''` | - |
| length | 验证码长度。为 `NaN`、无穷大、0、负数或 `null` 时回退为 4；小数向下取整 | `number` | `4` | - |
| isFocus | 是否自动聚焦 | `boolean` | `true` | - |
| isDisabled | 是否禁用 | `boolean` | `false` | - |
| isReadonly | 是否只读 | `boolean` | `false` | - |
| size | 尺寸。未知值回退为 `default` | `'small' \| 'default' \| 'large'` | `'default'` | - |
| type | 输入框类型。未知值回退为 `box` | `'box' \| 'line' \| 'bottom'` | `'box'` | - |
| isMask | 是否遮罩模式 | `boolean` | `false` | - |
| gap | 输入框间距（rpx）。为 `NaN`、无穷大或负数时回退为 10 | `number` | `10` | - |
| name | 表单字段名 | `string` | `''` | - |
| keyboard | 键盘类型 | `'number' \| 'text'` | `'number'` | `number` 时输入和粘贴都会去掉非数字字符；`text` 时不过滤字符 |
| isCursor | 是否显示光标 | `boolean` | `false` | - |

### Events

| 事件名 | 说明 | 回调参数 |
| ------ | ---- | -------- |
| onChange | 输入值变化时触发 | `value: string` |
| onComplete | 验证码输入完成时触发 | `value: string` |
| onFocus | 输入框聚焦时触发 | - |
| onBlur | 输入框失焦时触发 | - |
| update:modelValue | `v-model` 绑定值更新 | `value: string` |

### Expose

| 方法名 | 说明 | 参数 | 返回值 |
| ------ | ---- | ---- | ------ |
| focus | 使输入框聚焦 | - | `void` |
| getValue | 获取规范化后的当前输入值 | - | `string` |
| isDisabled | 获取当前是否禁用（含 Form 联动的禁用状态） | - | `boolean` |

## 键盘与焦点

容器可通过 Tab 聚焦，并带有 `role` `group`、`aria-disabled` 和 `aria-readonly`。禁用时 `tabindex` 为 `-1`，不进入 Tab 顺序。隐藏的原生输入框 `tabindex` 为 `-1`。容器获得焦点时，若未禁用且未只读，焦点会交给隐藏输入框。

H5 上，当焦点在容器上而不是内部输入框时，Backspace 删除最后一位；焦点在内部输入框时，Backspace 交给原生处理。Escape 或 Delete 清空当前值。禁用或只读时忽略这些按键。重复的 Escape 或 Delete 会被忽略。
