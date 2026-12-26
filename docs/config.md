---
layout: doc
outline: deep
title: 配置
titleTemplate: SeeYouUI - 配置
description: SeeYouUI 组件库 配置
iframeSrc: /pages/index/index
---

# 配置

::: danger 警告
在配置 SeeYouUI 组件库前，请确保您已经 [安装](install.md) 了 SeeYouUI 组件库。
:::

## 在 main.js 中引入 SeeYouUI

按需使用组件时，配置下方的 easycom 即可。若需要在 H5 和 App 端全量注册，可参考以下 Vue 3 入口。通过 `uni_modules` 安装时，将组件库导入路径改为 `@/uni_modules/see-u-ui`。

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

## 在 App.vue 中引入全局样式

在 `App.vue` 中不带 `scoped` 的 `<style lang="scss">` 里引入一次 `theme.scss`。已有全局样式块时，只需添加其中的导入语句。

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

uni-app 会把 `uni.scss` 注入每个 SCSS 文件。这里仅放变量，避免重复输出全局样式。若需要 `$see-primary` 等 Sass 变量，可按安装方式在 `uni.scss` 中添加 `@import "@/uni_modules/see-u-ui/index.scss";` 或 `@import "see-u-ui/src/index.scss";`。

## 在 pages.json 中配置 easycom 组件自动引入

将以下规则合并到 `pages.json`，保留已有的页面配置。五个子组件的文件位于父组件目录中，精确规则需排在通用规则 `^see-(.*)` 之前。可用组件以实际安装的文件为准。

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

## npm 1.3.3 兼容配置 {#npm-133}

[项目模板](https://github.com/seeyouui/see-u-ui-project) 使用已发布的 `see-u-ui@1.3.3`，内含 84 个组件目录。[Git 源码](https://github.com/seeyouui/see-u-ui) 包含 213 个组件目录。上面的两条商品导航规则仅在所用版本包含 `see-goods-action` 时生效。

微信小程序请使用 easycom，并用 `#ifndef MP` 同时包住全量导入和 `app.use(SeeYouUI)`。直接导入 1.3.3 包入口可能引入微信小程序编译器无法处理的倒计时插槽绑定。如需在微信小程序使用倒计时，请使用已显式传递插槽字段的 Git 源码。

1.3.3 的全局骨架屏通过 `@/utils/hooks/useSkeletonGlobal` 查找 Hook。模板已提供此文件。接入现有项目时，可在 `@/utils/hooks/useSkeletonGlobal.ts` 中转导出包内的 Hook，确保显隐状态共享。Git 源码已使用相对路径，无需此兼容文件。

```ts
export { useSkeletonGlobal } from 'see-u-ui/src/utils/hooks/useSkeletonGlobal/index.ts'
```

接下来，请查看[快速上手](/quick-start)或[按钮示例](/components/button/index)。

## 不使用 easycom

也可以在页面的 `<script setup>` 中手动引入组件。以下示例使用 H5 的具名导入方式。微信小程序使用 npm 1.3.3 时，优先选择 easycom 或下方的组件文件路径。

```vue{3,8}
<template>
  <view class="container">
    <SeeButton title="主要按钮" type="primary" />
  </view>
</template>

<script lang="ts" setup>
import { SeeButton } from "see-u-ui";
</script>
```


## 按需引入与 Tree-Shaking

Git 源码已将具名导出与全量注册拆分，支持 Tree-Shaking 的打包器可以移除未使用的组件。若只需加载按钮及其依赖，可以直接引入组件文件。

```ts
import SeeButton from 'see-u-ui/src/components/see-button/see-button.vue'
```

### unplugin-vue-components（Vite H5）

源码中提供了 `SeeYouUIResolver`（`uni_modules/see-u-ui/resolver.ts`）。**当前 npm `see-u-ui@1.3.3` 尚未打包该文件**，因此：

- **uni_modules / 插件市场安装**：可从本地路径引入 resolver：

```ts
import Components from 'unplugin-vue-components/vite'
import { SeeYouUIResolver } from '@/uni_modules/see-u-ui/resolver'

export default {
  plugins: [
    Components({
      resolvers: [SeeYouUIResolver({ uniModules: true })],
    }),
  ],
}
```

`SeeYouUIResolver` 接受 `packageName` 和 `uniModules`。未传入 `packageName` 时，导入根路径默认为 `see-u-ui/src`；`uniModules` 为 `true` 时默认为 `@/uni_modules/see-u-ui`。显式传入 `packageName` 时使用该路径，并忽略 `uniModules`。普通组件解析为 `<根路径>/components/see-<kebab>/see-<kebab>.vue`。`SeeLayoutItem`、`SeeGridItem`、`SeeCollapseItem`、`SeeGoodsActionIcon` 和 `SeeGoodsActionButton` 解析到各自父组件目录下的文件。

- **npm 安装**：请继续优先使用 pages.json `easycom`，或按上文「具名导出 / 深度路径」手动引入组件。

::: tip
小程序端请继续优先配置 pages.json easycom；resolver 主要服务 Vite H5 / SPA 生态。
:::
