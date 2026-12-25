---
layout: doc
outline: deep
title: 导航栏标题国际化
titleTemplate: SeeYouUI - 导航栏标题国际化
description: SeeYouUI 组件库 导航栏标题国际化 Hook
iframeSrc: /pages/index/index
---

# 导航栏标题国际化（useNavbarI18n）

> `useNavbarI18n` 用于让页面导航栏标题跟随语言切换：在页面挂载时，以及当前语言变化时，调用 `uni.setNavigationBarTitle` 将标题设置为翻译 key 对应的文案。
>
> > 此 API 源码：[GitHub](https://github.com/seeyouui/see-u-ui/blob/main/uni_modules/see-u-ui/utils/hooks/useNavbarI18n/index.ts)

## 使用方式

```vue
<script setup>
import { useNavbarI18n } from 'see-u-ui'

// 在页面的 setup 中调用
useNavbarI18n('navbar.button')
</script>
```

## API

### `useNavbarI18n(key)`

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| key | `string` | — | 导航栏标题的翻译 key，例如 `'navbar.button'` |

**返回值：** 无（`void`）。

### 行为说明

- 在组件 `onMounted` 时调用一次 `uni.setNavigationBarTitle({ title: t(key) })`。
- 监听 `useI18n()` 返回的 `locale`，语言变化时再次设置标题。
- 组件库内置的 `navbar.*` 翻译 key 只有 `navbar.button`（中文「Button 按钮」，英文「Button」）。其他页面标题请通过 `createI18n` 自行注册对应的 key。

::: tip 注意
需要在 `setup` 中调用，因为它依赖 `onMounted` 与 `watch`。
:::
