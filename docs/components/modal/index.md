---
layout: doc
outline: deep
title: Modal 模态框
titleTemplate: SeeYouUI - Modal 模态框
description: SeeYouUI 组件库 see-modal 模态框组件
iframeSrc: /pages/seeModal/index
---

# Modal 模态框

> 模态弹窗，支持标题、内容、确认/取消按钮，常用于二次确认、信息提示等场景。

## 平台差异说明

| App（vue） | App（nvue） | H5  | 小程序 |
| ---------- | ----------- | --- | ------ |
| √          | √           | √   | √      |

## 基本使用

[Git 源码](/install)中的 `see-modal` 直接引入 `see-popup`，微信小程序页面无需单独注册。使用 `see-u-ui@1.3.3` 时若弹窗未显示，请检查编译产物 `see-modal.json` 的 `usingComponents`。若缺少 `see-popup`，可改用 Git 源码。

用 `v-model:show` 控制显示。只需确认按钮时，可设置 `:is-show-cancel-btn="false"`。

```vue
<script setup>
import { ref } from 'vue'

const show = ref(false)
const onConfirm = () => console.log('已确认')
const onCancel = () => console.log('已取消')
</script>

<template>
  <see-button title="删除" @click="show = true" />
  <see-modal
    v-model:show="show"
    title="提示"
    content="确认删除该数据？"
    @on-confirm="onConfirm"
    @on-cancel="onCancel"
  />
</template>
```

## 按钮类型

- 通过 `confirmType` 设置确认按钮类型：`primary`（默认）、`danger`、`warning`。

```html
<see-modal v-model:show="show" title="警告" content="此操作不可逆" confirmType="danger" />
```

## 关闭前钩子

点击按钮时，`beforeClose` 会收到 `'confirm'` 或 `'cancel'`。返回 `false` 或让 Promise 解析为 `false` 可以阻止关闭。下例要求填写名称后才能确认，取消按钮始终可用。

```vue
<script setup lang="ts">
import { ref } from 'vue'

const show = ref(false)
const name = ref('')
const onBeforeClose = (action: 'confirm' | 'cancel') =>
  action === 'cancel' || name.value.trim().length > 0
</script>

<template>
  <see-button title="编辑名称" @click="show = true" />
  <see-modal v-model:show="show" title="名称" :before-close="onBeforeClose">
    <input v-model="name" placeholder="请输入名称" />
  </see-modal>
</template>
```

## 命令式调用

`modal.confirm()` 显示确认和取消按钮，`modal.alert()` 只显示确认按钮。两者都返回 Promise，等待后得到 `{ confirm, cancel }`。请用 `result.confirm` 判断用户是否确认。在 H5 端按 Escape 关闭弹窗，或在允许点击遮罩关闭时点击遮罩，结果中的 `cancel` 也为 `true`。

下例使用 Git 源码。使用 `see-u-ui@1.3.3` 时，H5 端点击按钮后 Promise 可能一直未完成。可改用上面的组件写法，监听 `@on-confirm` 和 `@on-cancel`。

```ts
import { modal } from '@/uni_modules/see-u-ui'

const result = await modal.confirm({
  title: '提示',
  content: '确认提交订单？',
  confirmType: 'primary'
})
if (result.confirm) {
  await modal.alert('已确认提交')
}
```

::: tip 平台差异
H5 端挂载 `SeeModal`，命令式方法支持 `ModalOptions` 中的 `confirmType`、`beforeClose`、`isCloseOnClickOverlay` 等选项。自定义宽度或插槽请使用组件写法。小程序和 App 端调用 `uni.showModal`，仅传递标题、内容、按钮文字及取消按钮的显示状态。
:::

## API

### Props

| 参数名 | 说明 | 类型 | 默认值 |
|--------|------|------|--------|
| show | 是否显示（`v-model:show`） | Boolean | `false` |
| title | 标题 | String | `''` |
| content | 内容文字 | String | `''` |
| isShowHeader | 是否显示标题栏 | Boolean | `true` |
| isShowFooter | 是否显示底部按钮区 | Boolean | `true` |
| confirmText | 确认按钮文字；为空时使用语言包：中文「确定」，英文「Confirm」 | String | `''` |
| cancelText | 取消按钮文字；为空时使用语言包：中文「取消」，英文「Cancel」 | String | `''` |
| isShowCancelBtn | 是否显示取消按钮 | Boolean | `true` |
| confirmType | 确认按钮类型 | `'primary' \| 'danger' \| 'warning'` | `'primary'` |
| isConfirmLoading | 确认按钮加载状态 | Boolean | `false` |
| isConfirmDisabled | 确认按钮禁用状态 | Boolean | `false` |
| width | 模态框宽度 | String | `'600rpx'` |
| zIndex | z-index 层级 | Number | `1001` |
| duration | 动画时长(ms) | Number | `300` |
| isCloseOnClickOverlay | 点击遮罩是否关闭 | Boolean | `false` |
| isLockScroll | 是否锁定背景滚动 | Boolean | `true` |
| beforeClose | 点击确认或取消时调用，返回 `false` 可阻止关闭 | `((action: 'confirm' \| 'cancel') => boolean \| Promise<boolean>) \| null` | `null` |

### Events

| 属性名 | 说明 | 回调参数 |
|--------|------|----------|
| onConfirm | 点击确认按钮时触发 | - |
| onCancel | 点击取消按钮时触发 | - |
| onOpen | 模态框打开时触发 | - |
| onOpened | 打开动画结束时触发 | - |
| onClose | 模态框关闭时触发 | - |
| onClosed | 关闭动画结束时触发 | - |
| update:show | v-model 更新 | `value: boolean` |

### Slots

| 插槽名 | 说明 |
|--------|------|
| header | 标题栏内容 |
| default | 内容区域 |
| footer | 底部按钮区内容 |

### Expose

| 方法名 | 说明 | 类型 |
|--------|------|------|
| open | 打开模态框（触发 `update:show` 为 `true`） | `() => void` |
| close | 关闭模态框（触发 `update:show` 为 `false`） | `() => void` |
