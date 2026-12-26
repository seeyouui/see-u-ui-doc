---
layout: doc
outline: deep
title: Popconfirm 气泡确认框
titleTemplate: SeeYouUI - Popconfirm 气泡确认框
description: SeeYouUI 组件库 seePopconfirm 气泡确认框组件
iframeSrc: /pages/seePopconfirm/index
---

# Popconfirm 气泡确认框

> 点击触发元素后弹出的轻量确认气泡，附带取消/确认操作，适合删除、提交等高危轻操作。基于 Popover 实现。

## 平台差异说明

| App（vue） | App（nvue） | H5  | 小程序 |
| :--------: | :---------: | :--: | :----: |
|     √      |      √      |  √   |   √    |

## 基本使用

已发布的 `see-u-ui@1.3.3` 不包含气泡确认框，请使用 [Git 源码](/install)。在微信小程序中，`see-popconfirm` 会直接引入 `see-popover`。若气泡未显示，请检查编译产物 `see-popconfirm.json` 的 `usingComponents` 中是否有 `see-popover`。

把触发元素放入默认插槽，用 `v-model:show` 绑定布尔值。通过 `content` 设置确认文案，监听 `@on-confirm` 或 `@on-cancel` 处理结果。

```vue
<script setup>
import { ref } from 'vue'

const show = ref(false)
const onDelete = () => console.log('已确认删除')
</script>

<template>
  <see-popconfirm v-model:show="show" content="确定删除该项吗？" @on-confirm="onDelete">
    <see-button title="删除" type="error" />
  </see-popconfirm>
</template>
```

## 危险确认

- `confirm-type` 支持 `primary` / `danger` / `warning`。
- 可自定义 `title`、`confirm-text`、`cancel-text`。

```html:line-numbers {}
<see-popconfirm
  v-model:show="show"
  title="危险操作"
  content="删除后不可恢复"
  confirm-type="danger"
  confirm-text="删除"
  @on-confirm="onDelete"
>
  <see-button title="删除" type="error" size="small" />
</see-popconfirm>
```

## 弹出位置

- `position` 与 Popover 一致，默认 `top`。

```html:line-numbers {}
<see-popconfirm v-model:show="show" position="bottom" content="确认执行？" @on-confirm="onOk">
  <see-button title="下方确认" type="primary" size="small" />
</see-popconfirm>
```

## 自定义内容

使用 `#content` 插槽自定义确认区。设置 `:is-show-icon="false"` 可隐藏警示图标。

```html:line-numbers {}
<see-popconfirm v-model:show="show" :is-show-icon="false" confirm-type="warning" @on-confirm="onOk">
  <see-button title="提交" type="warning" size="small" />
  <template #content>
    <text>自定义确认文案</text>
  </template>
</see-popconfirm>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| show | 是否显示（`v-model:show`） | `boolean` | `false` |
| title | 标题 | `string` | `''` |
| content | 确认文案 | `string` | `''` |
| position | 弹出位置 | `PopoverPosition` | `'top'` |
| confirmText | 确认按钮文字 | `string` | `''`（i18n） |
| cancelText | 取消按钮文字 | `string` | `''`（i18n） |
| isShowCancelBtn | 是否显示取消按钮 | `boolean` | `true` |
| confirmType | 确认按钮类型 | `'primary' \| 'danger' \| 'warning'` | `'primary'` |
| isConfirmLoading | 确认按钮加载中 | `boolean` | `false` |
| isConfirmDisabled | 确认按钮禁用 | `boolean` | `false` |
| isShowIcon | 是否显示警示图标 | `boolean` | `true` |
| isDisabled | 是否禁用 | `boolean` | `false` |
| isShowArrow | 是否显示箭头 | `boolean` | `true` |
| offset | 偏移距离 (rpx) | `number` | `12` |
| zIndex | z-index | `number` | `2000` |
| width | 气泡宽度 | `string` | `'auto'` |
| maxWidth | 最大宽度 | `string` | `'560rpx'` |
| beforeClose | 点击确认或取消时调用，返回 `false` 可阻止关闭。点击气泡外部时不会调用 | `((action: 'confirm' \| 'cancel') => boolean \| Promise<boolean>) \| null` | `null` |

### Events

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| onConfirm | 点击确认 | — |
| onCancel | 点击取消 | — |
| onOpen | 打开时触发 | — |
| onClose | 关闭时触发 | — |
| update:show | v-model 更新 | `(value: boolean)` |

### Slots

| 名称 | 说明 |
| --- | --- |
| default | 触发器 |
| content | 自定义确认文案区 |

### 方法

通过 ref 调用：

| 方法名 | 说明 |
| --- | --- |
| open | 打开气泡 |
| close | 关闭气泡 |
