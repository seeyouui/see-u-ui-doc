---
layout: doc
outline: deep
title: SendCode 发送验证码
titleTemplate: SeeYouUI - SendCode 发送验证码
description: SeeYouUI 组件库 seeSendCode 发送验证码按钮组件
iframeSrc: /pages/seeSendCode/index
---

# SendCode 发送验证码

带倒计时的发送验证码按钮，支持 `beforeSend` 异步校验、手动 `start/reset`，以及文字/按钮两种外观。常与 `SeeCode` / `SeeNumberKeyboard` 搭配使用。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 基础用法

点击后触发 `onSend` 并自动进入倒计时；可通过 `beforeSend` 校验手机号等前置条件。

```vue
<template>
  <see-send-code :seconds="60" :before-send="validateMobile" @onSend="sendSms" />
</template>

<script setup>
const validateMobile = () => /^1\d{10}$/.test(mobile.value)
const sendSms = () => { /* request API */ }
</script>
```

## 手动开始倒计时

设置 `is-auto-start=false`，在接口成功后再调用 `start()`。

```vue
<template>
  <see-send-code ref="btn" :is-auto-start="false" @onSend="onSend" />
</template>

<script setup>
import { ref } from 'vue'
const btn = ref(null)
const onSend = async () => {
  await apiSendSms()
  btn.value?.start()
}
</script>
```

## 按钮外观

```vue
<template>
  <see-send-code variant="button" size="large" />
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| seconds | `number` | `60` | 倒计时秒数。开始时会向下取整；为 0、空值或无法转成数字时按 60 处理；小于 1 时按 1 处理。expose 的 `start(seconds)` 传入的秒数使用同一规则 |
| text | `string` | `''` | 默认按钮文案（默认读取国际化配置） |
| countingText | `string` | `''` | 倒计时文案模板，使用 `{s}` 作为剩余秒数占位；为空时使用语言包：中文「{s}s 后重新获取」，英文「Retry in {s}s」 |
| variant | `'text' \| 'button'` | `'text'` | 外观 |
| size | `'small' \| 'default' \| 'large'` | `'default'` | 尺寸 |
| isDisabled | `boolean` | `false` | 是否禁用（不含倒计时禁用） |
| isAutoStart | `boolean` | `true` | 点击后是否自动开始倒计时 |
| beforeSend | `() => boolean \| Promise<boolean>` | `-` | 发送前校验，返回 `false` 或 rejected 时不开始 |
| ariaLabel | `string` | `''` | 无障碍标签 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| onSend | `-` | 点击发送（通过 beforeSend 后触发） |
| onStart | `(seconds: number)` | 倒计时开始 |
| onFinish | `-` | 倒计时结束 |
| onChange | `(seconds: number)` | 倒计时每秒回调 |

## Slots

| 插槽名 | 参数 | 说明 |
|--------|------|------|
| default | `{ counting: boolean, remain: number, text: string }` | 自定义按钮内容 |

## Expose

| 方法名 | 签名 | 说明 |
|--------|------|------|
| start | `(seconds?: number) => void` | 开始倒计时 |
| reset | `() => void` | 重置为可发送状态 |

---

### 跨平台说明

- 点击或轻触按钮在各端都会触发发送。
- 键盘触发仅在 H5 生效：按钮可聚焦时，按 Enter 或空格等同于点击。App 与小程序端不处理该按键。
