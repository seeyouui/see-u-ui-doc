---
layout: doc
outline: deep
title: Configuration
titleTemplate: SeeYouUI - Configuration
description: SeeYouUI Component Library Configuration
iframeSrc: /pages/index/index
---

# Configuration

::: danger Warning
Before configuring the SeeYouUI component library, please ensure you have [installed](install.md) it.
:::

## Import SeeYouUI in main.js

For on-demand imports, configure easycom below. To register the full library on H5 and App, use this Vue 3 entry. With `uni_modules`, change the component import to `@/uni_modules/see-u-ui`.

```js
import App from './App.vue'
import { createSSRApp } from 'vue'
// #ifndef MP
import SeeYouUI from 'see-u-ui'
// #endif

export function createApp() {
  const app = createSSRApp(App)
  // #ifndef MP
  app.use(SeeYouUI)
  // #endif
  return { app }
}
```

## Global styles in App.vue

Import `theme.scss` once in an unscoped `<style lang="scss">` block in `App.vue`. If the block already exists, add just the import.

::: code-group

```vue [uni_modules]
<style lang="scss">
@import "@/uni_modules/see-u-ui/theme.scss";
</style>
```

```vue [npm]
<style lang="scss">
@import "see-u-ui/src/theme.scss";
</style>
```

:::

uni-app injects `uni.scss` into each SCSS file. Keep it for variables to avoid emitting the theme repeatedly. If you use Sass variables like `$see-primary`, add `@import "@/uni_modules/see-u-ui/index.scss";` or `@import "see-u-ui/src/index.scss";` to `uni.scss` according to your installation.

## Configure easycom component auto-import in pages.json

Merge these rules into `pages.json` and keep your existing pages. The five child components live in their parent directories, so put their exact matches before `^see-(.*)`. Rules only resolve files included in your installation.

::: code-group

```json [uni_modules]
{
  "easycom": {
    "autoscan": true,
    "custom": {
      "^see-layout-item$": "@/uni_modules/see-u-ui/components/see-layout/see-layout-item.vue",
      "^see-grid-item$": "@/uni_modules/see-u-ui/components/see-grid/see-grid-item.vue",
      "^see-collapse-item$": "@/uni_modules/see-u-ui/components/see-collapse/see-collapse-item.vue",
      "^see-goods-action-icon$": "@/uni_modules/see-u-ui/components/see-goods-action/see-goods-action-icon.vue",
      "^see-goods-action-button$": "@/uni_modules/see-u-ui/components/see-goods-action/see-goods-action-button.vue",
      "^see-(.*)": "@/uni_modules/see-u-ui/components/see-$1/see-$1.vue"
    }
  }
}
```

```json [npm]
{
  "easycom": {
    "autoscan": true,
    "custom": {
      "^see-layout-item$": "see-u-ui/src/components/see-layout/see-layout-item.vue",
      "^see-grid-item$": "see-u-ui/src/components/see-grid/see-grid-item.vue",
      "^see-collapse-item$": "see-u-ui/src/components/see-collapse/see-collapse-item.vue",
      "^see-goods-action-icon$": "see-u-ui/src/components/see-goods-action/see-goods-action-icon.vue",
      "^see-goods-action-button$": "see-u-ui/src/components/see-goods-action/see-goods-action-button.vue",
      "^see-(.*)": "see-u-ui/src/components/see-$1/see-$1.vue"
    }
  }
}
```

:::

## Compatibility with npm 1.3.3 {#npm-133}

The [starter project](https://github.com/seeyouui/see-u-ui-project) uses the published `see-u-ui@1.3.3` package with 84 component directories. The [Git source](https://github.com/seeyouui/see-u-ui) contains 213. The two GoodsAction rules apply only to builds that include `see-goods-action`.

For WeChat Mini Programs, use easycom and keep both the full import and `app.use(SeeYouUI)` inside `#ifndef MP`. Importing the 1.3.3 package root can pull in a CountDown slot binding that the WeChat compiler rejects. To use CountDown there, use the Git source with explicit slot props.

The 1.3.3 skeleton component resolves its hook through `@/utils/hooks/useSkeletonGlobal`. The starter already provides this file. In an existing app, re-export the package hook from `@/utils/hooks/useSkeletonGlobal.ts` to share its visibility state. The Git source uses a relative import and needs no compatibility file.

```ts
export { useSkeletonGlobal } from 'see-u-ui/src/utils/hooks/useSkeletonGlobal/index.ts'
```

Continue with [Quick Start](/en/quick-start) or the [Button example](/en/components/button/index).

## Without using easycom

You can also import individual components in `<script setup>`. The example below uses a named export for H5. For a WeChat Mini Program using npm 1.3.3, prefer easycom or the component file path shown below.

```vue{3,8}
<template>
  <view class="container">
    <SeeButton title="Primary Button" type="primary" />
  </view>
</template>

<script lang="ts" setup>
import { SeeButton } from "see-u-ui";
</script>

```


## On-demand import and Tree-Shaking

The Git source separates named exports from full registration. Bundlers that support tree shaking can drop unused components. To import just the Button file and its dependencies, use its direct path.

```ts
import SeeButton from 'see-u-ui/src/components/see-button/see-button.vue'
```

### unplugin-vue-components (Vite H5)

If your project uses easycom in `pages.json`, you can skip the resolver for the same tags. For Vite H5 projects that use `unplugin-vue-components`, add `Components(...)` to the existing plugin list. Keep your Vue and uni-app conditional compilation plugins in place.

**Local source**. This example assumes `vite.config.ts` is in the project root and the library lives in `src/uni_modules/see-u-ui`. Use a relative import in the config because Vite loads it before it applies your app's `@` alias. If `uni_modules` is at the project root, import from `./uni_modules/see-u-ui/resolver`.

```ts
import Components from 'unplugin-vue-components/vite'
import { SeeYouUIResolver } from './src/uni_modules/see-u-ui/resolver'

export default {
  plugins: [
    // Keep your existing compiler plugins here.
    Components({
      resolvers: [SeeYouUIResolver({ uniModules: true })],
    }),
  ],
}
```

When compiling the app, point `@` at the directory containing `uni_modules`. To use a different library root, pass it as `packageName`. An explicit `packageName` takes precedence over `uniModules`.

**Development package**. The published `see-u-ui@1.3.3` lacks the resolver. Use easycom or manual imports with that release. If you install a package built from current source that exports `./resolver`, import `SeeYouUIResolver` from `see-u-ui/resolver` and call `SeeYouUIResolver()` in the example above. The default component root is `see-u-ui/src`.

The resolver loads each Vue file's default export. Both `SeeBackTop` and `<see-backtop>` resolve to `components/see-backtop/see-backtop.vue`. The files for `SeeLayoutItem`, `SeeGridItem`, `SeeCollapseItem`, `SeeGoodsActionIcon` and `SeeGoodsActionButton` live in their parent components' directories.

For Mini Programs, prefer easycom in `pages.json`.
