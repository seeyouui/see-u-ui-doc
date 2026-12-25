---
layout: doc
outline: deep
title: Precautions
titleTemplate: SeeYouUI - Precautions
description: SeeYouUI Component Library Precautions
iframeSrc: /pages/index/index
---

# Precautions

## Sass Warnings

In versions `sass 1.80.0` and above, a warning occurs: _Deprecation Warning: Sass @import rules are deprecated and will be removed in Dart Sass 3.0.0._ Because the `@use` syntax in newer Sass versions is quite aggressive, upgrading to `@use` would be a breaking change. Therefore, it is recommended to pin `sass` to the following versions to resolve the warnings.

```json
"sass": "1.63.2",
"sass-loader": "10.4.1",

```

## WeChat Mini Program

::: tip Tip
The WeChat Mini Program base library needs to be set to version 2.19.2 or higher; otherwise, an error will occur.
:::

## Alipay Mini Program

::: tip Tip
SeeYouUI supports the Alipay Mini Program only when component2 mode is enabled.
:::

- Alipay upgraded to component2 mode a long time ago. This mode supports more features and characteristics. In uni-app, many features such as provide/inject, $slots, etc., require this mode to be enabled. This mode is disabled by default in new uni-app projects. Therefore, you need to enable it in the `manifest.json` at the project root. If the `mp-alipay` attribute node does not exist, simply add it:

```json
"mp-alipay" : {
    "component2": true
},

```

## Pros and Cons of uni.scss

`uni.scss` is a project file that comes with new uni-app projects. The preprocessor used is `sass/scss`. As a result, uni-app officially recommends `scss`. Similarly, SeeYouUI is a staunch advocate of `scss`, and we do not recommend using `less`, `stylus`, etc., in `uni-app`.

uni.scss has the following characteristics:

- No need to import; uni-app will automatically include this file during compilation.
- Scss variables defined here can be used globally, allowing for the definition of colors, themes, sizes, and other variables.
- uni.scss will be compiled into every scss file (please pay close attention to this sentence).

> In summary, we can see that `uni.scss` primarily utilizes `scss` features to define global variables for use by any style tag that declares `lang=scss`. However, this introduces a problem:
>
> > Everything written in uni.scss will be injected into every file that declares scss. This means if your uni.scss has several hundred lines and is about 10k in size, that 10k will be injected into all other scss files (pages). If your application has 50 pages, this could potentially increase the overall package size by 50 \* 10 = 500k. This might result in the Mini Program package being too large to preview or publish. Therefore, we suggest you only place scss variable-related content in uni.scss.

## Mini Program Style Isolation & Custom Styling

WeChat Mini Program custom components enable style isolation by default, so parent page CSS selectors targeting inner component classes will not apply directly:

- **Prefer component Props and CSS variables**: Override styles via theme variables (e.g., `--see-primary`) or props like `customStyle` / `inputStyle` for consistent behavior across H5, App, and Mini Programs.
- **When deep overrides are required**: Set `styleIsolation: 'shared'` in the Mini Program page/component `options` before using `:deep()` selectors.
- **Dynamic theming in Mini Programs**: Mini Programs cannot inject inline CSS variables onto a global `<html>` root. Always wrap each page root with `<see-config>` when using `useTheme` or `useThemeColor` (see [Theme](/en/theme) and [useThemeColor](/en/api/theme/useThemeColor)).

## H5 vs. Mini Program Cross-Platform Checklist

| Scenario | H5 Behavior | WeChat Mini Program / App Behavior | Recommended Approach |
| --- | --- | --- | --- |
| Phone dialing & sharing | Browsers restrict native dialing; Web Share API supported | Uses `uni.makePhoneCall` / `uni.share` | Handle platform differences inside click/share callbacks |
| Soft keyboard events | No native keyboard height callback | Supports `onKeyboardHeightChange` | Adjust fixed bottom bars dynamically on MP/App |
| Large lists | Too many DOM nodes degrade frame rate | Large `setData` payloads cause jank | Enable `isVirtual` virtualization on `IndexList` and `Tree` for large datasets; `Select` virtualizes automatically when flat options exceed 50 and there are no groups |
| CSS units | Supports `px` / `rpx` / `rem` | Prefer consistent `rpx` or numeric `px` values | Avoid mixing incompatible unit bases across breakpoints |

## FAQ & Performance Tips

### 1. Components are not auto-imported after configuring `easycom`?

- Verify that `easycom.custom` in `pages.json` matches your installation method (`see-u-ui/src/components/...` for npm vs. `@/uni_modules/see-u-ui/components/...` for `uni_modules`; see [Configuration](/en/config)).
- Always **restart** HBuilderX or the Vite dev server after editing `pages.json` so the updated `easycom` rules take effect.

### 2. Manual theme switching or custom theme colors don't apply in WeChat Mini Programs?

- Ensure each page's root content is wrapped in `<see-config>` (Mini Programs have no global `<html>` element for theme classes or inline CSS variables).
- When using `useThemeColor`, call `applyThemeColorOnLaunch()` as early as possible inside `App.vue`'s `onLaunch` hook to prevent an initial color flash.

### 3. How to optimize large lists, frequent gestures, or barrage feeds?

- **Virtual window rendering**: When rendering hundreds or thousands of items in `IndexList` or `Tree`, enable `isVirtual` to render only visible rows. `Select` has no `isVirtual` prop; it virtualizes automatically when there are more than 50 flat options and no groups, keeping both H5 DOM nodes and Mini Program `setData` payloads small.
- **Incremental barrage updates**: With `Barrage`, prefer calling the `add()` method or appending to `list` instead of replacing the entire array on every tick.
- **Keep high-frequency callbacks lightweight**: `Slider`, `FloatingPanel`, `FloatingBubble`, `ColorPicker`, `ImagePreview`, `ImgCropper`, `Tabs`, and `Anchor` already coalesce touchmove/scroll updates via `requestAnimationFrame`; avoid heavy synchronous work or unrelated reactive state mutations inside their event handlers.
