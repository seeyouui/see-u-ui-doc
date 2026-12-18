---
layout: doc
outline: deep
title: Customize Theme
titleTemplate: SeeYouUI - Customize Theme
description: SeeYouUI is a high-quality component library based on uni-app, developed using TypeScript, providing rich components and utility functions to help you quickly build cross-platform applications. SeeYouUI Customize Theme
iframeSrc: /pages/config/index
---

# Customize Theme

> SeeYouUI provides theme configuration capabilities, allowing you to [customize theme](#customize-theme-1) colors as needed.

::: tip Tip
The current theme is <ThemeToggle darkText="Dark" lightText="Light" />. You can toggle it via the top right corner of the documentation.
:::

## Global Dark Mode

Dark mode takes effect globally by default, changing all SeeYouUI components on the page to a dark style.

:balloon: You only need to add two lines of code in [manifest.json](https://uniapp.dcloud.net.cn/collocation/manifest.html):

::: code-group

```json[H5]:line-numbers {}
"h5" : {
    "darkmode" : true,
    "themeLocation" : "theme.json",
},

```

```json[app]:line-numbers {}
"app-plus" : {
    "darkmode" : true,
    "themeLocation" : "theme.json",
},

```

```json[mini Program]:line-numbers {}
"mp-weixin" : {
    "darkmode" : true,
    "themeLocation" : "theme.json",
},

```

:::

Okay! Restart the project, try switching your phone's **Light/Dark** mode, and see the effect!

## Dynamic Switching

SeeYouUI provides the [useTheme](./api/theme/useTheme) Hook so you can switch global themes programmatically.

::: warning Note
Manual theme switching overrides the system preference. Unless explicitly needed, prefer the [Follow System](#global-dark-mode) mode.
:::

::: danger WeChat Mini Program
To switch global themes manually in WeChat Mini Programs, wrap each page with `<see-config>` as shown in [WeChat Mini Program Manual Theme Switching](#wechat-mini-program-manual-theme-switching).
:::

```vue
<template>
  <text>Current theme: {{ themeMode }}</text>
  <button @click="setLightMode">Light</button>
  <button @click="setDarkMode">Dark</button>
  <button @click="setFollowSystem">Follow System</button>
</template>

<script lang="ts" setup>
import { useTheme } from "see-u-ui";
const { themeMode, setLightMode, setDarkMode, setFollowSystem } = useTheme();
</script>
```

### WeChat Mini Program Manual Theme Switching

> Because each WeChat Mini Program page runs in an isolated root without a global `<html>` class, wrap each page with `<see-config>`:

```vue
<template>
  <see-config>
    <!-- Your page content -->
  </see-config>
</template>
```

## Customize Theme

> Create your own color scheme! The custom theme color feature allows you to set custom colors for 4 semantic tokens (`primary` / `success` / `warning` / `error`). The system automatically derives a complete palette and applies it globally.

::: tip
This feature works with the [useThemeColor](./api/theme/useThemeColor) Hook. No component source code changes are needed.
:::

### Using the Config Page

On the config page ([`pages/config/index.vue`](https://github.com/seeyouui/see-u-ui/blob/main/pages/config/index.vue)), you can customize colors visually:

1. **Select token type**: Click the tab for Primary / Success / Warning / Error
2. **Pick a color**: Click the "Pick Color" area to open the native color picker
3. **Reset**: Click "Reset" to restore a single token, or "Reset All" to restore everything

### Using Programmatically

You can control theme colors in any Vue component using the `useThemeColor` Hook:

```vue
<script lang="ts" setup>
import { useThemeColor } from "see-u-ui";

const { customColors, setColor, setColors, resetColor, resetAll, isCustomized } = useThemeColor();

// Set primary to purple
setColor("primary", "#9b6dff");

// Batch set
setColors({ primary: "#ff5500", success: "#00cc88" });

// Reset
resetColor("warning");
resetAll();
</script>

<template>
  <view>
    <text>Current primary: {{ customColors.primary || "Default" }}</text>
    <button @click="resetAll()">Reset All</button>
  </view>
</template>
```

### Color Derivation Rules

Each base color automatically derives a complete 4-level palette:

**Light mode derivation:**

| Level | Adjustment |
|-------|------------|
| `base` | Original color |
| `dark` | HSL: s+5, l-10 |
| `disabled` | HSL: s-20, l+25 |
| `light` | HSL: s-10, l+42 |

**Dark mode derivation:**

| Level | Adjustment |
|-------|------------|
| `base` | Original color (unchanged) |
| `dark` | HSL: s-5, l-15 |
| `disabled` | HSL: s-15, l-30 |
| `light` | rgba of base, 0.15 opacity |

### How It Works Globally

Custom theme colors work by **dynamically injecting a `<style>` tag** to override the default CSS variables in `theme.scss`. No component code needs to be modified.

```
Component → var(--see-primary) → theme.scss defaults
                               ↘ Custom <style> overrides
```

**H5 / App-Plus**: Injects `<style id="see-theme-color-runtime">` in `document.head`, with selectors matching `theme.scss` exactly.

**Mini Program**: Uses the `<see-config>` component's `:style` binding to inject CSS variables into the root view.

### API Reference

See [useThemeColor](./api/theme/useThemeColor) for the full API documentation.

#### `useThemeColor()` Return Value

| Method/Property | Description |
|----------------|-------------|
| `customColors` | Reactive current custom color state |
| `isCustomized` | Whether any color has been customized |
| `setColor(token, color)` | Set a color (`null` to reset) |
| `setColors(colors)` | Batch set multiple colors |
| `resetColor(token)` | Reset a single token |
| `resetAll()` | Reset all tokens |

#### Startup Restoration

Call in `App.vue` `onLaunch` as early as possible to prevent color flash:

```ts
import { applyThemeColorOnLaunch } from "see-u-ui";

onLaunch(() => {
  applyThemeColorOnLaunch();
  // ... other initialization
});
```

### Available Color Tokens

| Token | Default | Purpose |
|-------|---------|---------|
| `primary` | `#3ca7ff` | Primary theme color |
| `success` | `#37d497` | Success state |
| `warning` | `#ffb645` | Warning state |
| `error` | `#ff6b6b` | Error/danger state |

### Mini Program Notes

Each page in Mini Programs needs to be wrapped with `<see-config>` to receive theme color CSS variables:

```vue
<template>
  <see-config>
    <view class="your-page">
      <!-- Page content -->
    </view>
  </see-config>
</template>
```

::: tip
The config page already has a complete custom theme color UI. If you're running the demo project, you can try it directly on the config page.
:::

## Core CSS Variables Reference

SeeYouUI defines a complete light/dark CSS custom property system in [`theme.scss`](https://github.com/seeyouui/see-u-ui/blob/main/uni_modules/see-u-ui/theme.scss) (151 light tokens and 89 dark-mode overrides). All components consume these tokens via `var(--see-*)`:

### Brand & Semantic Colors

| Variable | Light Default | Dark Default | Usage |
| -------- | ------------- | ------------ | ----- |
| `--see-primary` | `#3ca7ff` | `#3ca7ff` | Primary brand color |
| `--see-primary-dark` | `#208ee8` | `#1d7fd6` | Primary pressed / dark |
| `--see-primary-disabled` | `#a8d8ff` | `#244a66` | Primary disabled |
| `--see-primary-light` | `#e9f6ff` | `rgba(60, 167, 255, 0.15)` | Primary tint background |
| `--see-success` | `#37d497` | `#37d497` | Success state |
| `--see-success-dark` | `#2bb881` | `#2aa372` | Success dark |
| `--see-success-disabled` | `#b6efd9` | `#245b4a` | Success disabled |
| `--see-success-light` | `#f2fff9` | `rgba(55, 212, 151, 0.15)` | Success tint background |
| `--see-warning` | `#ffb645` | `#ffb645` | Warning state |
| `--see-warning-dark` | `#f0a233` | `#e09a2d` | Warning dark |
| `--see-warning-disabled` | `#ffd9a6` | `#5a4424` | Warning disabled |
| `--see-warning-light` | `#fff6e8` | `rgba(255, 182, 69, 0.15)` | Warning tint background |
| `--see-error` | `#ff6b6b` | `#ff6b6b` | Error / danger state |
| `--see-error-dark` | `#e85b5b` | `#d55555` | Error dark |
| `--see-error-disabled` | `#ffbaba` | `#5a2e2e` | Error disabled |
| `--see-error-light` | `#fff2f2` | `rgba(255, 107, 107, 0.15)` | Error tint background |
| `--see-info` | `#f8f8f8` | `#343434` | Neutral / info surface |
| `--see-info-text` | `#303133` | `#ffffff` | Neutral / info text |
| `--see-info-border` | `#e5e5e5` | `#4c4c4c` | Neutral / info border |

### Text, Border & Surface Colors

| Variable | Light Default | Dark Default | Usage |
| -------- | ------------- | ------------ | ----- |
| `--see-main-color` | `#2e2f33` | `#e5e6eb` | Primary text |
| `--see-content-color` | `#5a5c60` | `#c9cdd4` | Body / regular text |
| `--see-tips-color` | `#8c8e93` | `#9ea3ab` | Secondary / hint text |
| `--see-light-color` | `#c9ccd1` | `#6b7078` | Placeholder / muted text |
| `--see-border-color` | `#aeb0b4` | `#3a3f45` | Primary border |
| `--see-border-two-color` | `#c3c5c8` | `#2f3338` | Secondary border |
| `--see-border-three-color` | `#d9dadc` | `#262a30` | Tertiary border |
| `--see-border-four-color` | `#eceff1` | `#1f2328` | Hairline / divider border |
| `--see-bg-color` | `#ffffff` | `#14171d` | Page / card background |
| `--see-bg-dark-color` | `#14171d` | `#0a0c10` | Deep dark background |
| `--see-surface-color` | `#fafbfc` | `#1f2328` | Interactive surface fill |
| `--see-overlay-bg` | `rgba(0, 0, 0, 0.6)` | `rgba(0, 0, 0, 0.6)` | Overlay backdrop |

## Component CSS Variable Appendix

All variables below come from [`theme.scss`](https://github.com/seeyouui/see-u-ui/blob/main/uni_modules/see-u-ui/theme.scss) `light-theme-vars` / `dark-theme-vars`, grouped by component domain. A dark-mode `—` means no dedicated dark override (inherits the light value or upstream `var(...)`).

### Brand Color Completions (info extras)

| Variable | Light Default | Dark Default | Usage |
| -------- | ------------- | ------------ | ----- |
| `--see-info-dark` | `#6e737c` | `#7a808a` | Info dark |
| `--see-info-disabled` | `#ebeef5` | `#2b2b2b` | Info disabled |
| `--see-info-light` | `#f2f3f5` | `rgba(255, 255, 255, 0.08)` | Info light background |

### Text & Background Aliases

| Variable | Light Default | Dark Default | Usage |
| -------- | ------------- | ------------ | ----- |
| `--see-text` | `#2e2f33` | `#ffffff` | Text color alias |
| `--see-dark-text` | `#ffffff` | `#ffffff` | Dark / inverted text |
| `--see-disabled-text` | `#f2f3f5` | `rgba(255, 255, 255, 0.4)` | Disabled text fill |
| `--see-light-text` | `#aeb0b4` | `#8b9098` | Light / muted text |
| `--see-text-color` | `var(--see-main-color)` | `var(--see-main-color)` | General text color |
| `--see-text-color-disabled` | `var(--see-light-color)` | `var(--see-disabled-text)` | Disabled text color |
| `--see-text-color-placeholder` | `var(--see-tips-color)` | `var(--see-tips-color)` | Placeholder text color |
| `--see-sub-color` | `var(--see-content-color)` | `var(--see-content-color)` | Secondary text color |
| `--see-disabled-color` | `var(--see-light-color)` | `var(--see-light-color)` | Disabled color |
| `--see-bg-secondary` | `var(--see-surface-color)` | `var(--see-surface-color)` | Secondary background |
| `--see-bg-color-secondary` | `var(--see-surface-color)` | `var(--see-surface-color)` | Secondary background color |
| `--see-bg-disabled` | `var(--see-info-disabled)` | `var(--see-info-disabled)` | Disabled background |
| `--see-fill-color-light` | `var(--see-info-light)` | `var(--see-info-light)` | Light fill |
| `--see-fill-color-lighter` | `var(--see-border-four-color)` | `var(--see-border-four-color)` | Lighter fill |
| `--see-mask-color` | `var(--see-overlay-bg)` | `var(--see-overlay-bg)` | Mask color alias |

### Shadows & Elevation

| Variable | Light Default | Dark Default | Usage |
| -------- | ------------- | ------------ | ----- |
| `--see-shadow-small` | `0 1px 3px rgba(0, 0, 0, 0.1)` | `0 1px 3px rgba(0, 0, 0, 0.45)` | Small shadow |
| `--see-shadow-medium` | `0 4px 12px rgba(0, 0, 0, 0.1)` | `0 4px 16px rgba(0, 0, 0, 0.5)` | Medium shadow |
| `--see-shadow-large` | `0 8px 24px rgba(0, 0, 0, 0.12)` | `0 10px 28px rgba(0, 0, 0, 0.55)` | Large shadow |
| `--see-card-shadow` | `0 2rpx 12rpx rgba(0, 0, 0, 0.06)` | `0 2rpx 14rpx rgba(0, 0, 0, 0.35)` | Card shadow |
| `--see-card-shadow-hover` | `0 4rpx 20rpx rgba(0, 0, 0, 0.1)` | `0 6rpx 22rpx rgba(0, 0, 0, 0.45)` | Card hover shadow |
| `--see-bottom-bar-shadow` | `0 -4rpx 16rpx rgba(0, 0, 0, 0.06)` | `0 -6rpx 20rpx rgba(0, 0, 0, 0.45)` | Bottom bar shadow |
| `--see-fab-shadow` | `0 8rpx 24rpx rgba(0, 0, 0, 0.18)` | `0 10rpx 28rpx rgba(0, 0, 0, 0.55)` | FAB shadow |
| `--see-floating-bubble-shadow` | `0 8rpx 28rpx rgba(0, 0, 0, 0.2)` | `0 10rpx 32rpx rgba(0, 0, 0, 0.55)` | Floating bubble shadow |
| `--see-floating-panel-shadow` | `0 -4rpx 24rpx rgba(0, 0, 0, 0.08)` | `0 -6rpx 28rpx rgba(0, 0, 0, 0.45)` | Floating panel shadow |
| `--see-select-dropdown-shadow` | `0 4rpx 16rpx rgba(0, 0, 0, 0.12)` | `0 6rpx 20rpx rgba(0, 0, 0, 0.5)` | Select dropdown shadow |
| `--see-slider-thumb-shadow` | `0 4rpx 12rpx rgba(0, 0, 0, 0.12)` | `0 4rpx 14rpx rgba(0, 0, 0, 0.45)` | Slider thumb shadow |
| `--see-slider-thumb-shadow-active` | `0 6rpx 24rpx rgba(0, 0, 0, 0.2)` | `0 8rpx 28rpx rgba(0, 0, 0, 0.55)` | Slider thumb active shadow |
| `--see-switch-node-shadow` | `0 2rpx 4rpx rgba(0, 0, 0, 0.15)` | `0 2rpx 6rpx rgba(0, 0, 0, 0.45)` | Switch node shadow |
| `--see-tour-card-shadow` | `0 8rpx 32rpx rgba(0, 0, 0, 0.18)` | `0 10rpx 36rpx rgba(0, 0, 0, 0.55)` | Tour card shadow |

### Navbar

| Variable | Light Default | Dark Default | Usage |
| -------- | ------------- | ------------ | ----- |
| `--see-navbar-bg` | `var(--see-bg-color)` | — | Navbar background |
| `--see-navbar-border-color` | `var(--see-border-four-color)` | — | Navbar border |
| `--see-navbar-height` | `88rpx` | — | Navbar height |
| `--see-navbar-mini-height` | `64rpx` | — | Mini navbar height |
| `--see-navbar-title-color` | `var(--see-main-color)` | — | Navbar title color |

### Tabbar

| Variable | Light Default | Dark Default | Usage |
| -------- | ------------- | ------------ | ----- |
| `--see-tabbar-bg` | `var(--see-bg-color)` | — | Tabbar background |
| `--see-tabbar-height` | `100rpx` | — | Tabbar height |
| `--see-tabbar-active-color` | `var(--see-primary)` | — | Tabbar active color |
| `--see-tabbar-inactive-color` | `var(--see-tips-color)` | — | Tabbar inactive color |
| `--see-tabbar-center-btn-bg` | `var(--see-primary)` | — | Center button background |
| `--see-tabbar-center-btn-size` | `112rpx` | — | Center button size |
| `--see-tabbar-center-btn-shadow` | `0 4rpx 16rpx rgba(60, 167, 255, 0.35)` | `0 4rpx 16rpx rgba(60, 167, 255, 0.25)` | Center button shadow |

### Popup / Toast / Modal / Notify / Tooltip

| Variable | Light Default | Dark Default | Usage |
| -------- | ------------- | ------------ | ----- |
| `--see-popup-radius` | `32rpx` | `32rpx` | Popup radius |
| `--see-popup-header-height` | `88rpx` | `88rpx` | Popup header height |
| `--see-toast-bg` | `rgba(0, 0, 0, 0.75)` | `rgba(60, 60, 67, 0.9)` | Toast background |
| `--see-toast-radius` | `12rpx` | `12rpx` | Toast radius |
| `--see-modal-radius` | `16rpx` | `16rpx` | Modal radius |
| `--see-notify-height` | `88rpx` | `88rpx` | Notify height |
| `--see-tooltip-bg` | `rgba(0, 0, 0, 0.8)` | `rgba(60, 60, 67, 0.9)` | Tooltip background |

### Tabs

| Variable | Light Default | Dark Default | Usage |
| -------- | ------------- | ------------ | ----- |
| `--see-tabs-bg` | `var(--see-bg-color)` | — | Tabs background |
| `--see-tabs-height` | `88rpx` | — | Tabs height |
| `--see-tabs-active-color` | `var(--see-primary)` | — | Tabs active color |
| `--see-tabs-inactive-color` | `var(--see-tips-color)` | — | Tabs inactive color |
| `--see-tabs-border-color` | `var(--see-border-four-color)` | — | Tabs border |
| `--see-tabs-line-color` | `var(--see-primary)` | — | Tabs line color |
| `--see-tabs-line-width` | `40rpx` | — | Tabs line width |
| `--see-tabs-line-height` | `4rpx` | — | Tabs line height |

### Dropdown

| Variable | Light Default | Dark Default | Usage |
| -------- | ------------- | ------------ | ----- |
| `--see-dropdown-active-color` | `var(--see-primary)` | — | Dropdown active color |
| `--see-dropdown-border-color` | `var(--see-border-four-color)` | — | Dropdown border |
| `--see-dropdown-menu-bg` | `var(--see-bg-color)` | — | Dropdown menu background |
| `--see-dropdown-menu-height` | `88rpx` | — | Dropdown menu height |
| `--see-dropdown-option-height` | `88rpx` | — | Dropdown option height |
| `--see-dropdown-panel-bg` | `var(--see-bg-color)` | `var(--see-surface-color)` | Dropdown panel background |
| `--see-dropdown-panel-max-height` | `560rpx` | — | Dropdown panel max height |

### Subsection

| Variable | Light Default | Dark Default | Usage |
| -------- | ------------- | ------------ | ----- |
| `--see-subsection-bg` | `var(--see-border-four-color)` | — | Subsection background |
| `--see-subsection-height` | `56rpx` | — | Subsection height |
| `--see-subsection-active-bg` | `var(--see-primary)` | — | Subsection active background |
| `--see-subsection-active-color` | `#ffffff` | `#ffffff` | Subsection active text |
| `--see-subsection-inactive-color` | `var(--see-main-color)` | — | Subsection inactive text |

### Pagination

| Variable | Light Default | Dark Default | Usage |
| -------- | ------------- | ------------ | ----- |
| `--see-pagination-height` | `80rpx` | — | Pagination height |
| `--see-pagination-button-size` | `72rpx` | — | Pagination button size |
| `--see-pagination-button-bg` | `var(--see-info)` | — | Pagination button background |
| `--see-pagination-active-bg` | `var(--see-primary)` | — | Pagination active background |
| `--see-pagination-active-color` | `#ffffff` | `#ffffff` | Pagination active text |
| `--see-pagination-disabled-color` | `var(--see-light-color)` | — | Pagination disabled color |

### Empty

| Variable | Light Default | Dark Default | Usage |
| -------- | ------------- | ------------ | ----- |
| `--see-empty-image-size` | `320rpx` | — | Empty image size |
| `--see-empty-title-color` | `var(--see-main-color)` | — | Empty title color |
| `--see-empty-description-color` | `var(--see-tips-color)` | — | Empty description color |
| `--see-empty-action-bg` | `var(--see-primary)` | — | Empty action background |
| `--see-empty-action-color` | `#ffffff` | — | Empty action text |

### Skeleton

| Variable | Light Default | Dark Default | Usage |
| -------- | ------------- | ------------ | ----- |
| `--see-skeleton-bg` | `var(--see-info-light)` | `rgba(255, 255, 255, 0.06)` | Skeleton background |
| `--see-skeleton-highlight` | `var(--see-border-four-color)` | `rgba(255, 255, 255, 0.12)` | Skeleton highlight |
| `--see-skeleton-global-bg` | `var(--see-info-light)` | `rgba(255, 255, 255, 0.06)` | Global skeleton background |
| `--see-skeleton-global-highlight` | `var(--see-border-four-color)` | `rgba(255, 255, 255, 0.12)` | Global skeleton highlight |

### Steps

| Variable | Light Default | Dark Default | Usage |
| -------- | ------------- | ------------ | ----- |
| `--see-steps-active-color` | `var(--see-primary)` | — | Steps active color |
| `--see-steps-finish-color` | `var(--see-success)` | — | Steps finish color |
| `--see-steps-error-color` | `var(--see-error)` | — | Steps error color |
| `--see-steps-wait-color` | `var(--see-tips-color)` | — | Steps wait color |
| `--see-steps-line-color` | `var(--see-border-four-color)` | — | Steps line color |
| `--see-steps-description-color` | `var(--see-tips-color)` | — | Steps description color |
| `--see-steps-icon-size` | `44rpx` | — | Steps icon size |

### Tree

| Variable | Light Default | Dark Default | Usage |
| -------- | ------------- | ------------ | ----- |
| `--see-tree-active-color` | `var(--see-primary)` | — | Tree active color |
| `--see-tree-connector-color` | `var(--see-border-three-color)` | `var(--see-border-color)` | Tree connector color |
| `--see-tree-hover-bg` | `var(--see-info-light)` | `rgba(255, 255, 255, 0.05)` | Tree hover background |
| `--see-tree-indent` | `36rpx` | — | Tree indent |
| `--see-tree-node-height` | `88rpx` | — | Tree node height |
| `--see-tree-search-height` | `72rpx` | — | Tree search height |

### Backtop / Swiper

| Variable | Light Default | Dark Default | Usage |
| -------- | ------------- | ------------ | ----- |
| `--see-backtop-bg` | `var(--see-bg-color)` | — | Backtop background |
| `--see-backtop-icon-color` | `var(--see-primary)` | — | Backtop icon color |
| `--see-backtop-shadow` | `var(--see-shadow-medium)` | `0 4rpx 12rpx rgba(0, 0, 0, 0.3)` | Backtop shadow |
| `--see-backtop-size` | `80rpx` | — | Backtop size |
| `--see-swiper-indicator-bg` | `rgba(0, 0, 0, 0.3)` | `rgba(0, 0, 0, 0.5)` | Swiper indicator background |
| `--see-swiper-indicator-color` | `#ffffff` | `#ffffff` | Swiper indicator color |
| `--see-swiper-title-bg` | `rgba(0, 0, 0, 0.5)` | `rgba(0, 0, 0, 0.7)` | Swiper title background |
| `--see-swiper-title-color` | `#ffffff` | `#ffffff` | Swiper title color |

### IndexList / CityLocate

| Variable | Light Default | Dark Default | Usage |
| -------- | ------------- | ------------ | ----- |
| `--see-index-list-header-bg` | `var(--see-border-four-color)` | — | Index list header background |
| `--see-index-list-header-height` | `56rpx` | — | Index list header height |
| `--see-index-list-item-height` | `88rpx` | — | Index list item height |
| `--see-index-list-nav-color` | `var(--see-primary)` | — | Index nav color |
| `--see-index-list-nav-font-size` | `22rpx` | — | Index nav font size |
| `--see-index-list-nav-width` | `40rpx` | — | Index nav width |
| `--see-index-list-search-height` | `72rpx` | `72rpx` | Index search height |
| `--see-city-locate-history-height` | `72rpx` | — | City locate history height |
| `--see-city-locate-hot-city-gap` | `16rpx` | — | Hot city gap |
| `--see-city-locate-search-height` | `80rpx` | — | City search height |

### Other Component Tokens

| Variable | Light Default | Dark Default | Usage |
| -------- | ------------- | ------------ | ----- |
| `--see-search-bg` | `var(--see-surface-color)` | `var(--see-surface-color)` | Search background |
| `--see-loading-speed` | `0.8s` | `0.8s` | Loading animation speed |
| `--see-highlight-mark-color` | `var(--see-primary, #3c9cff)` | `var(--see-primary, #3c9cff)` | Highlight mark color |
