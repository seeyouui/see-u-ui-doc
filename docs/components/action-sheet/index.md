---
layout: doc
outline: deep
title: ActionSheet 动作面板
titleTemplate: SeeYouUI - ActionSheet 动作面板
description: SeeYouUI 组件库 see-action-sheet 动作面板组件
iframeSrc: /pages/seeActionSheet/index
---

# ActionSheet 动作面板

从底部弹出的动作面板，提供一组选项供用户选择。

## 基本使用

```vue
<script setup lang="ts">
import { ref } from 'vue'

const show = ref(false)
const actions = [
  { name: '选项一', value: 1 },
  { name: '选项二', value: 2 },
  { name: '选项三', value: 3, color: '#ee0a24' },
]

const onSelect = (action, index) => {
  console.log('选中:', action, index)
  show.value = false
}
</script>

<template>
  <see-button @click="show = true">弹出动作面板</see-button>
  <see-action-sheet
    v-model:show="show"
    title="标题"
    :actions="actions"
    @on-select="onSelect"
  />
</template>
```

## 键盘与选项规则

- 选项和取消按钮是按钮。禁用或加载中的选项带有 `aria-disabled`，加载中的选项还带有 `aria-busy`，并且不进入 Tab 顺序。
- 仅 H5：在可用选项或取消按钮上按 Enter 或空格会触发选择或取消，并阻止空格的默认滚动。长按产生的重复 keydown 不会再次触发。
- `actions` 为 `null` 或不是数组时不渲染选项，因此字符串不会按单个字符渲染成多个选项。
- 为 `null` 或非对象的选项会被隐藏，但后续选项的原始索引保持不变，`onSelect` 的 `index` 仍对应传入数组中的位置。
- 组件卸载后的选项点击、取消和键盘操作不会再生效。

## API

### Props

| 参数名 | 说明 | 类型 | 默认值 |
|--------|------|------|--------|
| show | 是否显示（v-model） | `Boolean` | `false` |
| title | 标题 | `String` | `''` |
| description | 描述文字 | `String` | `''` |
| actions | 选项列表。`null` 或不是数组时不渲染选项；`null` 或非对象的选项会被隐藏，后续选项的原始索引保持不变 | `ActionSheetAction[]` | `[]` |
| cancelText | 取消按钮文字；为空时使用语言包：中文「取消」，英文「Cancel」 | `String` | `''` |
| isShowCancelBtn | 是否显示取消按钮 | `Boolean` | `true` |
| zIndex | z-index 层级 | `Number` | `1001` |
| duration | 动画时长(ms) | `Number` | `300` |
| isCloseOnClickOverlay | 点击遮罩是否关闭 | `Boolean` | `true` |
| isRound | 是否圆角 | `Boolean` | `true` |
| isSafeArea | 是否适配安全区 | `Boolean` | `true` |
| beforeClose | 关闭前钩子 | `(() => boolean \| Promise<boolean>) \| null` | `null` |

### ActionSheetAction

| 参数名 | 说明 | 类型 | 默认值 |
|--------|------|------|--------|
| name | 选项名称 | `String` | - |
| description | 选项描述 | `String` | - |
| icon | 左侧图标 | `String` | - |
| color | 选项文字颜色 | `String` | - |
| isDisabled | 是否禁用 | `Boolean` | `false` |
| loading | 是否加载中 | `Boolean` | `false` |
| value | 选项值 | `any` | - |

### Events

| 属性名 | 说明 | 回调参数 |
|--------|------|----------|
| onSelect | 选中选项时触发 | `(action: ActionSheetAction, index: number)` |
| onCancel | 点击取消时触发 | - |
| onOpen | 打开时触发 | - |
| onClose | 关闭时触发 | - |
| update:show | v-model 更新 | `(value: boolean)` |

### Slots

| 插槽名 | 说明 | 作用域参数 |
|--------|------|------------|
| default | 自定义主体内容 | `-` |
| header | 自定义顶部标题区域 | `-` |
| action | 自定义单个选项行内容 | `{ action: ActionSheetAction, index: number }` |

### Expose

| 方法名 | 说明 | 类型 |
|--------|------|------|
| open | 打开操作菜单（触发 `update:show` 为 `true`） | `() => void` |
| close | 关闭操作菜单（触发 `update:show` 为 `false`） | `() => void` |

### 平台差异

| 属性 | 微信小程序 | H5 | App |
|------|-----------|-----|-----|
| show | 支持 | 支持 | 支持 |
| title | 支持 | 支持 | 支持 |
| actions | 支持 | 支持 | 支持 |
| beforeClose | 支持 | 支持 | 支持 |
| isSafeArea | 支持 | 支持 | 支持 |
