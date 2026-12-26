---
layout: doc
outline: deep
title: 气泡定位
titleTemplate: SeeYouUI - 气泡定位
description: SeeYouUI 组件库 气泡定位 Hook
iframeSrc: /pages/index/index
---

# 气泡定位（usePopoverPosition）

> `usePopoverPosition` 是一个气泡/文字提示定位 Hook，支持 12 个方向定位，自动边界检测和翻转，计算箭头样式。
>
> > 此 API 源码：[GitHub](https://github.com/seeyouui/see-u-ui/blob/main/uni_modules/see-u-ui/utils/hooks/usePopoverPosition/index.ts)

## 使用方式

在 H5 上，引用可以指向原生元素或以 DOM 元素为根的 uni-app 视图。请在触发元素和气泡都已挂载且可见后测量。动态显示气泡时，先等待 `nextTick()`，再调用 `updatePosition()`。

```vue
<template>
  <view ref="triggerRef">触发元素</view>
  <view ref="popoverRef" :style="popoverStyle">
    <view class="arrow" :style="arrowStyle" />
    气泡内容
  </view>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { usePopoverPosition } from 'see-u-ui'

const triggerRef = ref(null)
const popoverRef = ref(null)

const { popoverStyle, arrowStyle, updatePosition } = usePopoverPosition({
  triggerRef,
  popoverRef,
  position: ref('top'),
  offset: ref(12)
})

onMounted(updatePosition)
</script>
```

## 支持的位置

```
top-left    top    top-right
left-top                   right-top
left                       right
left-bottom                right-bottom
bottom-left bottom bottom-right
```

## API

### `usePopoverPosition(options)`

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| options.triggerRef | `Ref<HTMLElement \| null>` | — | 触发元素引用 |
| options.popoverRef | `Ref<HTMLElement \| null>` | — | 气泡元素引用 |
| options.position | `MaybeRef<PopoverPosition>` | — | 弹出位置 |
| options.offset | `MaybeRef<number>` | `12` | 偏移距离(rpx) |
| options.arrowSize | `MaybeRef<number>` | `10` | 箭头大小(rpx) |

**返回值：**

| 属性/方法 | 类型 | 说明 |
|-----------|------|------|
| computedPosition | `Ref<PopoverPosition>` | 计算后的位置（可能因边界翻转）。`position` 变化时会先同步为新的传入值，但不会重新计算坐标；需要再调用 `updatePosition` 才会移动气泡并重新做边界翻转 |
| popoverStyle | `ComputedRef<CSSProperties>` | 只包含 `position: fixed` 和 `zIndex: 2000`，不含 `top` / `left`。坐标由 `updatePosition` 直接写到气泡元素的 `style.top` 和 `style.left` |
| arrowStyle | `ComputedRef<CSSProperties>` | 箭头样式 |
| updatePosition | `() => void` | 手动重新计算位置，并把 `top` / `left` 写到气泡元素上。`popoverRef` 为空时不更新 |
| triggerRect | `Ref<Rect>` | 触发元素矩形信息 |

### `Rect`

`triggerRect` 的类型。字段来自触发元素的 `getBoundingClientRect()`，相对视口。初始值为全 0，测量到触发元素后更新。

| 字段 | 类型 | 说明 |
|------|------|------|
| top | `number` | 相对视口顶部的距离 |
| left | `number` | 相对视口左侧的距离 |
| width | `number` | 宽度 |
| height | `number` | 高度 |
| bottom | `number` | 相对视口顶部到底边的距离 |
| right | `number` | 相对视口左侧到右边的距离 |

### `PopoverPosition`

```ts
type PopoverPosition =
  | 'top' | 'top-left' | 'top-right'
  | 'bottom' | 'bottom-left' | 'bottom-right'
  | 'left' | 'left-top' | 'left-bottom'
  | 'right' | 'right-top' | 'right-bottom'
```

::: tip 注意
当气泡超出视口边界（含 16px 内边距）时，自动翻转到对侧。rpx 值会自动转换为 px。
:::
