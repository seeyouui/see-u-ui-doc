---
layout: doc
outline: deep
title: SlideVerify 滑动验证
titleTemplate: SeeYouUI - SlideVerify 滑动验证
description: SeeYouUI 组件库 seeSlideVerify 滑动验证组件
iframeSrc: /pages/seeSlideVerify/index
---

# SlideVerify 滑动验证

滑块人机验证组件，支持触摸与鼠标拖动、自定义通过阈值与配色、验证耗时回调、键盘无障碍触发以及编程式重置。

## 平台兼容性

|  App(vue)  |  App(nvue)  |  H5  |  小程序  |
| :-------: | :--------: | :--: | :-----: |
|     ✅    |     ✅     |  ✅  |   ✅    |

## 基础用法

通过 `v-model` 绑定验证状态，滑块拖至右侧终点自动锁定并触发 `onSuccess`（携带耗时 ms）；可通过 `ref.reset()` 重置。

```vue
<template>
  <see-slide-verify ref="verifyRef" v-model="verified" @onSuccess="onPass" />
</template>

<script setup>
import { ref } from 'vue'
const verifyRef = ref(null)
const verified = ref(false)
const onPass = (duration) => console.log('verified in', duration, 'ms')
</script>
```

## 自定义文案与配色

```vue
<template>
  <see-slide-verify
    v-model="verified"
    text="拖动滑块解锁"
    success-text="已解锁"
    active-bg="#7232dd"
    success-bg="#07c160"
    :radius="22"
  />
</template>
```

## 禁用状态

```vue
<template>
  <see-slide-verify :model-value="false" is-disabled />
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| modelValue | `boolean` | `false` | 是否已通过验证（v-model） |
| text | `string` | `''` | 默认提示文案（默认读取国际化配置） |
| successText | `string` | `''` | 验证通过后的提示文案（默认读取国际化配置） |
| height | `number` | `44` | 轨道高度（px） |
| sliderWidth | `number` | `48` | 滑块宽度（px） |
| trackWidth | `number` | `300` | 轨道回退宽度（px），当环境无法测量 DOM 宽度时生效 |
| radius | `number` | `8` | 圆角大小（px） |
| threshold | `number` | `0.95` | 触发通过的滑动比例阈值。会限制在 0.5 到 1 之间；为 0、空值或无法转成数字时按 0.95 处理 |
| trackBg | `string` | `''` | 轨道背景色 |
| activeBg | `string` | `''` | 滑动进度背景色 |
| successBg | `string` | `''` | 验证成功后的进度背景色 |
| sliderBg | `string` | `''` | 滑块背景色 |
| isDisabled | `boolean` | `false` | 是否禁用 |
| ariaLabel | `string` | `''` | 无障碍标签 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| update:modelValue | `(verified: boolean)` | v-model 更新 |
| onSuccess | `(duration: number)` | 验证通过，返回耗时（ms） |
| onFail | `-` | 未滑到终点松手触发 |
| onReset | `-` | 重置验证状态时触发 |
| onStart | `-` | 开始拖动时触发 |

## Slots

| 插槽名 | 参数 | 说明 |
|--------|------|------|
| text | `{ verified: boolean, progress: number }` | 自定义轨道提示文案 |
| slider | `{ verified: boolean }` | 自定义滑块图标内容 |

## Expose

| 方法名 | 签名 | 说明 |
|--------|------|------|
| reset | `() => void` | 重置为未验证状态 |

---

### 跨平台说明

- 触摸拖动在各端可用。
- 鼠标拖动仅在 H5 生效：`mousedown` 的处理逻辑包在 `#ifdef H5` 中，App 与小程序端不会跟随鼠标移动。
- 键盘触发仅在 H5 生效：聚焦后按 Enter 或空格会直接完成验证，并以耗时 `0` 触发 `onSuccess`。App 与小程序端不处理该按键。
