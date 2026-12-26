---
layout: doc
outline: deep
title: Copy 复制
titleTemplate: SeeYouUI - Copy 复制
description: SeeYouUI 组件库 see-copy 复制组件
iframeSrc: /pages/seeCopy/index
---

# Copy 复制

点击即可复制文字内容到剪贴板，支持自定义触发内容和成功提示。

## 基本使用

```vue
<template>
  <see-copy text="要复制的文字内容">
    <see-button>点击复制</see-button>
  </see-copy>
</template>
```

## 自定义提示

```vue
<template>
  <see-copy
    text="自定义提示内容"
    toast-message="已复制到剪贴板"
    :toast-duration="2000"
  >
    <text>点击复制此文本</text>
  </see-copy>
</template>
```

## 关闭提示 / 禁用状态

```vue
<see-copy text="silent" :is-show-toast="false">
  <text>复制但不提示</text>
</see-copy>

<see-copy text="disabled" is-disabled>
  <text>已禁用</text>
</see-copy>
```

## 命令式调用

在同一页使用两种方式时，请在 `<script setup>` 中给命令式方法取别名。局部变量 `seeCopy` 可能遮住模板中的 `<see-copy>`，导致插槽内容无法显示。

下例使用 Git 源码。在使用 `see-u-ui@1.3.3` 的 JavaScript 模板里，可改为 `import { copy as clipboard } from 'see-u-ui/src/components/see-copy/index.ts'`，避免[在微信小程序中加载整个包](/config#npm-133)。

```vue
<script setup>
import { seeCopy as clipboard } from '@/uni_modules/see-u-ui'

const copyCode = () => clipboard.copy('A123')
</script>

<template>
  <see-copy text="A123"><text>A123</text></see-copy>
  <see-button title="复制编号" @click="copyCode" />
</template>
```

## API

### Props

| 参数名 | 说明 | 类型 | 默认值 |
|--------|------|------|--------|
| text | 要复制的文字 | `String` | `''` |
| isShowToast | 复制成功后是否显示提示 | `Boolean` | `true` |
| toastMessage | 成功提示文字；为空时使用语言包 copy.success（中文「复制成功」，英文「Copied successfully」） | `String` | `''` |
| toastDuration | 提示显示时长(ms) | `Number` | `1500` |
| isDisabled | 是否禁用复制 | `Boolean` | `false` |
| isHighlight | 点击时是否高亮文字 | `Boolean` | `false` |

### Events

| 属性名 | 说明 | 回调参数 |
|--------|------|----------|
| onSuccess | 复制成功时触发 | `(text: string)` |
| onError | 复制失败时触发 | `(error: Error)` |
| onClick | 点击时触发（复制前） | `(text: string)` |

### Slots

| 插槽名 | 说明 |
|--------|------|
| default | 自定义触发内容 |

### 命令式 API

```ts
import { seeCopy as clipboard } from '@/uni_modules/see-u-ui'

/**
 * 复制文字到剪贴板
 * @param text 要复制的文字
 * @param options 可选：showToast、toastMessage
 * @returns Promise<boolean> 是否复制成功
 */
const success = await clipboard.copy('要复制的文字')
```

### 平台差异

| 属性 | 微信小程序 | H5 | App |
|------|-----------|-----|-----|
| text | 支持 | 支持 | 支持 |
| isShowToast | 支持 | 支持 | 支持 |
| toastMessage | 支持 | 支持 | 支持 |
| isHighlight | 支持 | 支持 | 支持 |
| seeCopy.copy() 命令式 | 支持 | 支持 | 支持 |

在 Git 源码中，`<see-copy>`、`clipboard.copy()` 和 `useCopy` 共用 H5 回退逻辑。安全上下文中优先调用 `navigator.clipboard.writeText()`。若接口不可用或调用失败，会尝试 `document.execCommand('copy')`，并在操作结束后移除临时文本框。`see-u-ui@1.3.3` 的组件在缺少 `navigator.clipboard` 时不会尝试回退。

小程序和 App 使用 `uni.setClipboardData`。自定义提示时，可先关闭内置提示，再根据方法返回的布尔值或 `@on-success`、`@on-error` 事件显示结果。
