---
layout: doc
outline: deep
title: 滚动锁定
titleTemplate: SeeYouUI - 滚动锁定
description: SeeYouUI 组件库 滚动锁定 Hook
iframeSrc: /pages/index/index
---

# 滚动锁定（useLockScroll）

> `useLockScroll` 是一个背景滚动锁定管理 Hook，基于全局引用计数实现多弹出层独立锁定/解锁，互不冲突。
>
> > 此 API 源码：[GitHub](https://github.com/seeyouui/see-u-ui/blob/main/uni_modules/see-u-ui/utils/hooks/useLockScroll/index.ts)

## 使用方式

```vue
<script setup>
import { ref } from 'vue'
import { useLockScroll } from 'see-u-ui'

const isShow = ref(false)
const { locked, lock, unlock } = useLockScroll(isShow)

// 自动跟随 isShow 变化锁定/解锁
// 也可手动调用 lock() / unlock()
</script>
```

## API

### `useLockScroll(isLocked)`

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| isLocked | `Ref<boolean>` | — | 是否锁定的响应式状态 |

**返回值：**

| 属性/方法 | 类型 | 说明 |
|-----------|------|------|
| locked | `Ref<boolean>` | 当前锁定状态 |
| lock | `() => void` | 手动锁定 |
| unlock | `() => void` | 手动解锁 |

### `resetLockScroll()`

强制重置全局锁定状态（引用计数归零、恢复 body 样式）。适用于页面导航或 keep-alive 场景。

H5 上，第一次锁定会记录 `document.documentElement.scrollTop` 或 `document.body.scrollTop`，并把 `body` 设为 `overflow: hidden`、`position: fixed`、`top` 为负的滚动位置、`width: 100%`。最后一个锁释放时恢复这些样式，并把滚动位置写回记录值。`resetLockScroll()` 只恢复 `body` 样式，不会把滚动位置写回记录值。

```ts
import { resetLockScroll } from 'see-u-ui'

// 页面 onUnload 时调用
resetLockScroll()
```

::: tip 注意
多个组件同时锁定时，只有全部解锁后才会恢复 body 滚动。组件卸载时自动解锁。当前 Git 版的 Popup 也参与这组锁。H5 会保留页面原有的行内样式和优先级。重置后，即使旧组件延迟卸载，也不会释放新页面的锁。
:::

::: info 跨端说明
仅 H5 端会修改 `body` 样式来锁定滚动。没有 DOM 的小程序和 App 端可安全调用，`useLockScroll` 只维护实例状态。阻止滚动穿透请使用遮罩层 `@touchmove.stop.prevent` 或 `page-meta`。
:::
