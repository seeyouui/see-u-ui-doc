---
layout: doc
outline: deep
title: Tabbar 底部导航栏
titleTemplate: SeeYouUI - Tabbar 底部导航栏
description: SeeYouUI 组件库 seeTabbar 底部导航栏组件
iframeSrc: /pages/seeTabbar/index
---

# Tabbar 底部导航栏

底部主导航栏。支持 2-5 标签切换、中央凸起按钮、Badge/Dot 徽标、路由模式、安全区适配。

## 基础用法

```vue
<template>
  <see-tabbar v-model="activeTab" :tabs="tabs" />
</template>

<script setup>
import { ref } from 'vue'

const activeTab = ref('home')
const tabs = [
  { name: 'home', text: '首页', icon: '🏠' },
  { name: 'category', text: '分类', icon: '📂' },
  { name: 'cart', text: '购物车', icon: '🛒' },
  { name: 'mine', text: '我的', icon: '👤' }
]
</script>
```

## Badge/Dot 徽标

```vue
<template>
  <see-tabbar v-model="activeTab" :tabs="tabs" />
</template>

<script setup>
const tabs = [
  { name: 'home', text: '首页', icon: '🏠' },
  { name: 'msg', text: '消息', icon: '💬', badge: 99 },
  { name: 'cart', text: '购物车', icon: '🛒', dot: true }
]
</script>
```

## 中央凸起按钮

```vue
<template>
  <see-tabbar v-model="activeTab" :tabs="tabs" @on-center-click="onCenterClick" />
</template>

<script setup>
const tabs = [
  { name: 'home', text: '首页', icon: '🏠' },
  { name: 'publish', text: '发布', icon: '➕', isCenter: true, centerIcon: '✚' },
  { name: 'mine', text: '我的', icon: '👤' }
]

const onCenterClick = () => {
  uni.navigateTo({ url: '/pages/publish/index' })
}
</script>
```

## TabbarItem

| 属性 | 类型 | 说明 |
|------|------|------|
| name | string \| number | 唯一标识 |
| text | string | 显示文字 |
| icon | string | 图标名称 |
| activeIcon | string | 选中时图标名称 |
| badge | string \| number | 徽标内容 |
| dot | boolean | 是否显示红点 |
| isDisabled | boolean | 是否禁用 |
| url | string | 路由模式下的页面路径 |
| isCenter | boolean | 是否为中央凸起按钮 |
| centerIcon | string | 中央按钮图标 |

## 键盘与切换行为

- 使用 roving tabindex：只有已选中且可用的 tab 可聚焦；选中项不存在或已禁用时，第一个可用 tab 可聚焦。其余 tab（包括禁用项）`tabindex` 为 `-1`。
- 仅 H5：按 Enter 或空格会激活当前 tab，并阻止默认行为。长按产生的重复 keydown 不会再次激活。
- 仅 H5：方向键在可用 tab 之间移动并激活，跳过禁用项，并在首尾循环。Home 跳到第一个可用 tab，End 跳到最后一个可用 tab。焦点会移到到达的 tab。
- 激活中央凸起按钮时只触发 `onClick` 和 `onCenterClick`，不会改变当前值。
- `switchTab` 会忽略禁用项和当前已选中的 tab。对中央凸起按钮调用时，只触发 `onClick` 和 `onCenterClick`，不会改变当前值，与点击一致。
- `tabs` 为 `null` 或不是数组时按空列表处理，渲染空的导航栏。
- 组件卸载后的点击、键盘操作和 `switchTab` 不会再生效。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| modelValue | string \| number | `''` | 当前选中的 tab name |
| tabs | TabbarItem[] | `[]` | tab 列表 |
| isFixed | boolean | `true` | 是否固定在底部 |
| isFrosted | boolean | `false` | 是否启用毛玻璃效果 |
| zIndex | number | `990` | 层级 |
| safeAreaInsetBottom | boolean | `true` | 是否适配底部安全区 |
| activeColor | string | `''` | 选中时颜色 |
| inactiveColor | string | `''` | 未选中时颜色 |
| bgColor | string | `''` | 自定义背景色 |
| border | boolean | `true` | 是否显示顶部边框 |
| route | boolean | `false` | 是否为路由模式 |
| placeholder | boolean | `true` | fixed 定位时是否生成占位元素 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| onChange | name, index | tab 切换 |
| onClick | name, index | tab 点击（切换前触发） |
| onCenterClick | - | 中央按钮点击 |
| update:modelValue | value | v-model 更新 |

## Expose

| 方法名 | 参数 | 说明 |
|--------|------|------|
| switchTab | name | 切换 tab |
| setBadge | name, badge | 设置徽标 |
| clearBadge | name | 清除徽标 |

## 平台差异说明

- 当 `safeAreaInsetBottom` 为 `true` 时，底部安全区的实现因平台而异。
- **H5**：安全区使用 `env(safe-area-inset-bottom)`，占位高度也按这个值计算。
- **非 H5**：安全区高度使用计算得到的像素值。组件在挂载时读取 `uni.getSystemInfoSync()` 的 `safeAreaInsets.bottom`；读取失败时回退为 `20` px。
