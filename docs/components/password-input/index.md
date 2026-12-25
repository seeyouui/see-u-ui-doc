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
| v-model / model-value | 绑定值 | `string` | `''` |
| length | 密码长度 | `number` | `6` |
| is-focus | 自动聚焦 | `boolean` | `false` |
| is-disabled | 禁用 | `boolean` | `false` |
| is-readonly | 只读 | `boolean` | `false` |
| size | 尺寸 | `CodeSize` | `default` |
| type | 显示类型 | `CodeType` | `box` |
| is-mask | 遮罩（圆点） | `boolean` | `true` |
| gap | 格子间距 rpx | `number` | `16` |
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
| getValue | 获取当前值 |
