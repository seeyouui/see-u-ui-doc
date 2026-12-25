---
layout: doc
outline: deep
title: Switch Theme
titleTemplate: SeeYouUI - Switch Theme
description: SeeYouUI useTheme composable for light, dark, and follow-system theme switching
iframeSrc: /pages/config/index
---

# Switch Theme (useTheme)

> `useTheme` is a Vue composable for theme switching that supports light, dark, and follow-system modes.
>
> It helps you handle common theme management needs including theme toggling, system theme listeners, and cross-platform compatibility (H5, App, Mini Programs).
>
> > Source code: [GitHub](https://github.com/seeyouui/see-u-ui/blob/main/uni_modules/see-u-ui/utils/hooks/useTheme/index.ts)

## Usage

::: code-group

```vue [Basic Usage]
<template>
  <view class="theme-demo">
    <text
      >Current theme: {{
        themeMode === "light"
          ? "Light"
          : themeMode === "dark"
          ? "Dark"
          : "System"
      }}</text
    >
    <text>Dark mode active: {{ isSwitchChecked ? "Yes" : "No" }}</text>

    <button @click="changeSwitch">Toggle Theme</button>
    <button @click="setLightMode">Light Mode</button>
    <button @click="setDarkMode">Dark Mode</button>
    <button @click="setFollowSystem">Follow System</button>
  </view>
</template>

<script setup>
import { useTheme } from "see-u-ui";

const {
  isManual,
  isSwitchChecked,
  themeMode,
  changeSwitch,
  setLightMode,
  setDarkMode,
  setFollowSystem,
} = useTheme();
</script>
```

```vue [With Switch Component]
<template>
  <view class="theme-switch">
    <text>Dark Mode</text>
    <switch :checked="isSwitchChecked" @change="changeSwitch" />
  </view>
</template>

<script setup>
import { useTheme } from "see-u-ui";

const { isSwitchChecked, changeSwitch } = useTheme();
</script>
```

:::

## Theme Modes

`useTheme` supports three theme modes:

| Mode     | Description              | Behavior                                                     |
| -------- | ------------------------ | ------------------------------------------------------------ |
| `light`  | Light mode               | Always uses the light theme; does not follow system changes  |
| `dark`   | Dark mode                | Always uses the dark theme; does not follow system changes   |
| `system` | Follow system (default)  | Automatically follows OS / host theme changes                |

## Platform Support

How `useTheme` works across platforms:

| Platform     | Implementation                                                            |
| ------------ | ------------------------------------------------------------------------- |
| H5           | Toggles `see-theme-light` / `see-theme-dark` classes on `document.documentElement` and persists via `localStorage` (`see-ui-theme-mode`) |
| App          | Sets native UI style via `plus.nativeUI.setUIStyle`                       |
| Mini Program | Broadcasts `mp-theme-change` via `uni.$emit` and persists via `uni.setStorageSync` (`mp-theme-mode`) |

> Both Mini Program and H5 automatically persist the selected theme mode to local storage and restore it on next launch.

## API

### `useTheme()`

**Theme switching composable**

**Returns:** `UseThemeReturn`

---

### Return Type

#### `UseThemeReturn`

| Property / Method | Type                                 | Description                                         |
| ----------------- | ------------------------------------ | --------------------------------------------------- |
| `isManual`        | `Ref<boolean>`                       | Whether theme was set manually (not follow-system)  |
| `isSwitchChecked` | `Ref<boolean>`                       | Whether the dark theme is currently active          |
| `themeMode`       | `Ref<'light' \| 'dark' \| 'system'>` | Current theme mode                                  |
| `changeSwitch`    | `() => void`                         | Toggle between light and dark mode                  |
| `setLightMode`    | `() => void`                         | Force light mode                                    |
| `setDarkMode`     | `() => void`                         | Force dark mode                                     |
| `setFollowSystem` | `() => void`                         | Switch to follow-system mode                        |

---

### Methods

#### `changeSwitch()`

Toggles the theme switch state. Switches from light to dark, or from dark to light.

**Note:** Calling this sets `themeMode` to `'light'` or `'dark'` (leaving `'system'` mode) and sets `isManual` to `true`.

---

#### `setLightMode()`

Forces light mode and stops following system theme changes.

**Behavior:**

- Sets `themeMode` to `'light'`
- Sets `isSwitchChecked` to `false`
- Sets `isManual` to `true`
- Applies the light theme

---

#### `setDarkMode()`

Forces dark mode and stops following system theme changes.

**Behavior:**

- Sets `themeMode` to `'dark'`
- Sets `isSwitchChecked` to `true`
- Sets `isManual` to `true`
- Applies the dark theme

---

#### `setFollowSystem()`

Switches to follow-system mode and automatically reacts to OS/host theme changes.

**Behavior:**

- Sets `themeMode` to `'system'`
- Sets `isManual` to `false`
- Updates `isSwitchChecked` according to the current system theme
- Applies the current system theme
- On H5 it then removes both `see-theme-light` and `see-theme-dark` from `document.documentElement`, so neither class remains after the call
- Listens for system theme changes and updates automatically

## Notes

1. **Initialization timing**: `useTheme` automatically applies the theme in `onMounted` to ensure proper initialization after mount.

2. **System theme listener**: System theme changes are only applied while `themeMode` is `'system'`. Manually selected modes are unaffected.

3. **Persistence**: Mini Programs persist the mode under `mp-theme-mode` in `uni` storage, and H5 persists it under `see-ui-theme-mode` in `localStorage`, restoring it automatically across reloads or page navigation.

4. **H5 platform**: H5 switches themes by toggling `see-theme-light` and `see-theme-dark` classes on `document.documentElement`. Ensure your theme stylesheet is imported properly.

5. **App platform**: App uses `plus.nativeUI.setUIStyle` to update native UI styling; make sure the `plus` runtime API is available.
