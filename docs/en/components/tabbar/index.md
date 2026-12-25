---
layout: doc
outline: deep
title: Tabbar Bottom Navigation Bar
titleTemplate: SeeYouUI - Tabbar Bottom Navigation Bar
description: SeeYouUI component library seeTabbar bottom navigation bar component
iframeSrc: /pages/seeTabbar/index
---

# Tabbar Bottom Navigation Bar

Bottom main navigation bar. Supports 2-5 tab switching, center raised button, Badge/Dot badges, route mode, and safe area adaptation.

## Basic Usage

```vue
<template>
  <see-tabbar v-model="activeTab" :tabs="tabs" />
</template>

<script setup>
import { ref } from 'vue'

const activeTab = ref('home')
const tabs = [
  { name: 'home', text: 'Home', icon: '🏠' },
  { name: 'category', text: 'Category', icon: '📂' },
  { name: 'cart', text: 'Cart', icon: '🛒' },
  { name: 'mine', text: 'Profile', icon: '👤' }
]
</script>
```

## Badge/Dot

```vue
<template>
  <see-tabbar v-model="activeTab" :tabs="tabs" />
</template>

<script setup>
const tabs = [
  { name: 'home', text: 'Home', icon: '🏠' },
  { name: 'msg', text: 'Messages', icon: '💬', badge: 99 },
  { name: 'cart', text: 'Cart', icon: '🛒', dot: true }
]
</script>
```

## Center Raised Button

```vue
<template>
  <see-tabbar v-model="activeTab" :tabs="tabs" @on-center-click="onCenterClick" />
</template>

<script setup>
const tabs = [
  { name: 'home', text: 'Home', icon: '🏠' },
  { name: 'publish', text: 'Publish', icon: '➕', isCenter: true, centerIcon: '✚' },
  { name: 'mine', text: 'Profile', icon: '👤' }
]

const onCenterClick = () => {
  uni.navigateTo({ url: '/pages/publish/index' })
}
</script>
```

## TabbarItem

| Property | Type | Description |
|----------|------|-------------|
| name | string \| number | Unique identifier |
| text | string | Display text |
| icon | string | Icon name |
| activeIcon | string | Icon name when active |
| badge | string \| number | Badge content |
| dot | boolean | Whether to show red dot |
| isDisabled | boolean | Whether disabled |
| url | string | Page path in route mode |
| isCenter | boolean | Whether it's a center raised button |
| centerIcon | string | Center button icon |

## Keyboard and Switching

- A roving tabindex is used: only the selected enabled tab is focusable. If the selected tab is missing or disabled, the first enabled tab is focusable. The other tabs, including disabled tabs, have `tabindex` `-1`.
- H5 only: Enter or Space activates the current tab and prevents the default behavior. Repeated keydown events from a held key do not activate it again.
- H5 only: arrow keys move and activate among enabled tabs, skipping disabled tabs and wrapping around. Home moves to the first enabled tab, and End moves to the last enabled tab. Focus moves to the reached tab.
- Activating a center raised button only emits `onClick` and `onCenterClick`, and does not change the current value.
- `switchTab` ignores a disabled tab and the currently selected tab. When called for a center raised button, it only emits `onClick` and `onCenterClick` and does not change the current value, matching a tap.
- When `tabs` is `null` or not an array, it is treated as an empty list and an empty bar is rendered.
- A tap, keyboard action, or `switchTab` after unmount has no effect.

## Props

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| modelValue | string \| number | `''` | Currently active tab name |
| tabs | TabbarItem[] | `[]` | Tab list |
| isFixed | boolean | `true` | Whether fixed at bottom |
| isFrosted | boolean | `false` | Whether to enable frosted glass effect |
| zIndex | number | `990` | z-index |
| safeAreaInsetBottom | boolean | `true` | Whether to adapt to bottom safe area |
| activeColor | string | `''` | Color when active |
| inactiveColor | string | `''` | Color when inactive |
| bgColor | string | `''` | Custom background color |
| border | boolean | `true` | Whether to show top border |
| route | boolean | `false` | Whether in route mode |
| placeholder | boolean | `true` | Whether to generate placeholder when fixed |

## Events

| Event | Parameters | Description |
|-------|-----------|-------------|
| onChange | name, index | Tab switch |
| onClick | name, index | Tab click (before switch) |
| onCenterClick | - | Center button click |
| update:modelValue | value | v-model update |

## Expose

| Method | Parameters | Description |
|--------|-----------|-------------|
| switchTab | name | Switch tab |
| setBadge | name, badge | Set badge |
| clearBadge | name | Clear badge |

## Platform Differences

- When `safeAreaInsetBottom` is `true`, the bottom safe area is implemented differently by platform.
- **H5**: the safe area uses `env(safe-area-inset-bottom)`, and the placeholder height uses the same value.
- **Non-H5**: the safe area uses a computed pixel height. On mount, the component reads `safeAreaInsets.bottom` from `uni.getSystemInfoSync()`; if that read fails, it falls back to `20` px.
