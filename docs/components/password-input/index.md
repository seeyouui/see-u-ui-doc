---
layout: doc
outline: deep
title: PasswordInput 密码输入框
titleTemplate: SeeYouUI - PasswordInput 密码输入框
description: SeeYouUI 组件库 SeePasswordInput 密码输入框
iframeSrc: /pages/seePasswordInput/index
---

# PasswordInput 密码输入框

> 密码输入框。基于 SeeCode 的薄封装，默认遮罩与数字键盘，适用于支付密码与验证码场景。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 代码示例

### 基础用法

```html:line-numbers {}
<see-password-input v-model="value" @on-complete="onComplete" />
```

### 明文显示

```html:line-numbers {}
<see-password-input v-model="value" :is-mask="false" />
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| v-model / model-value | 绑定值。数字会转为字符串显示，`NaN` 显示为空；`null` 或 `undefined` 视为空；数组会拼接各项（忽略 `null` 项）；其他类型视为空。超过密码长度的值会被截断 | `string` | `''` |
| length | 密码长度。为 `NaN`、无穷大、0、负数或 `null` 时回退为 6；小数向下取整 | `number` | `6` |
| is-focus | 自动聚焦 | `boolean` | `false` |
| is-disabled | 禁用。父级 Form 禁用时也会禁用容器 | `boolean` | `false` |
| is-readonly | 只读。父级 Form 只读时容器也会视为只读 | `boolean` | `false` |
| size | 尺寸 | `CodeSize` | `default` |
| type | 显示类型 | `CodeType` | `box` |
| is-mask | 遮罩（圆点） | `boolean` | `true` |
| gap | 格子间距 rpx。为 `NaN`、无穷大或负数时回退为 16 | `number` | `16` |
| is-cursor | 显示光标 | `boolean` | `true` |
| aria-label | 无障碍标签；为空时使用「密码输入」 | `string` | `''` |

### Events

| 事件名 | 说明 | 回调参数 |
|------|------|------|
| update:modelValue | `v-model` 更新。内部输入值变化时触发 | `(value: string)` |
| on-change | 值变化 | `(value: string)` |
| on-complete | 输入完成 | `(value: string)` |
| on-focus / on-blur | 聚焦 / 失焦 | - |

### Methods

| 方法名 | 说明 |
|------|------|
| focus | 聚焦 |
| getValue | 获取规范化后的当前值 |

## 键盘与焦点

容器可通过 Tab 聚焦，并带有 `aria-disabled` 和 `aria-readonly`。禁用时 `tabindex` 为 `-1`，不进入 Tab 顺序。容器获得焦点时，若未禁用且未只读，焦点会交给内部输入框。禁用和只读会同时考虑组件自身以及父级 Form。

H5 上，当焦点在容器上（而不是内部输入框）时，Backspace 删除最后一位，Escape 或 Delete 清空当前值。禁用或只读时忽略这些按键。重复的 Escape 或 Delete 会被忽略；值为空时，重复的 Backspace 也会被忽略。
