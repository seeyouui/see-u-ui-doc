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

已用 `pages.json` 的 easycom 配置组件时，无需为相同标签再添加解析器。以下示例适用于使用 `unplugin-vue-components` 的 Vite H5 项目。保留已有的 Vue 和 uni-app 条件编译配置，把 `Components(...)` 加入插件列表。

**从本地源码加载**。假设 `vite.config.ts` 在项目根目录，组件库放在 `src/uni_modules/see-u-ui`。Vite 读取配置文件时还没有应用项目的 `@` 别名，所以这里用相对路径。若 `uni_modules` 位于根目录，则改用 `./uni_modules/see-u-ui/resolver`。

```ts
import Components from 'unplugin-vue-components/vite'
import { SeeYouUIResolver } from './src/uni_modules/see-u-ui/resolver'

export default {
  plugins: [
    // 保留项目已有的编译插件
    Components({
      resolvers: [SeeYouUIResolver({ uniModules: true })],
    }),
  ],
}
```

编译应用时，`@` 应指向放置 `uni_modules` 的源码目录。若使用其他路径，可以通过 `packageName` 直接指定库的导入根路径。显式设置的路径优先于 `uniModules`。

**从 npm 开发包加载**。当前发布的 `see-u-ui@1.3.3` 没有解析器，请使用 easycom 或手动导入。使用从最新源码打包、导出 `./resolver` 的开发包时，可以从 `see-u-ui/resolver` 导入 `SeeYouUIResolver`，并用 `SeeYouUIResolver()` 替换上面的参数调用。默认组件根路径为 `see-u-ui/src`。

解析器通过单文件组件的默认导出加载组件。`SeeBackTop` 和 `<see-backtop>` 对应 `components/see-backtop/see-backtop.vue`。`SeeLayoutItem`、`SeeGridItem`、`SeeCollapseItem`、`SeeGoodsActionIcon` 和 `SeeGoodsActionButton` 位于各自父组件的目录。

小程序端优先使用 `pages.json` 的 easycom 配置。
