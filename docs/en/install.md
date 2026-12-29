---
layout: doc
title: Installation
description: SeeYouUI Component Library Installation
iframeSrc: /pages/index/index
---

# Installation

For a new project, clone the [starter project](https://github.com/seeyouui/see-u-ui-project) and install the versions recorded in `package-lock.json`. Then open `see-u-ui-project` in HBuilderX.

```sh
git clone https://github.com/seeyouui/see-u-ui-project.git
cd see-u-ui-project
npm ci
```

The starter pins the published `see-u-ui@1.3.3` package, which has **84 component directories**. The [Git source](https://github.com/seeyouui/see-u-ui/tree/main/uni_modules/see-u-ui) has **213**. For components such as `see-goods-action` and `see-auto-complete`, copy the entire `uni_modules/see-u-ui` directory from the source tree into your app and follow the [uni_modules setup](/en/config).

## TypeScript versions

For the [CLI project](https://github.com/seeyouui/see-u-ui-cli), run `pnpm install --frozen-lockfile` and then `pnpm type-check`. The lockfile pairs Vue 3.5.25 with TypeScript 5.4.5. Type checking includes dependency declarations. If an older project reports missing `NoInfer` or `ToggleEvent` in Vue declarations, check that both the command line and the editor use the workspace version of TypeScript.

The npm package built from Git uses the consuming project's `File` type. It passes strict declaration checks with Vue 3.5.25 and both TypeScript 5.4.5 and 5.9.3.

The starter pins the published 1.3.3 release, which predates these fixes. With Vue 3.5.25 and TypeScript 5.9.3, the Checkbox and Radio declarations in that release still trigger `TS2344`. For strict checks, follow the [npm build instructions](https://github.com/seeyouui/see-u-ui-npm) to test a package built from source.

## Install via Dcloud Plugin (Recommended)

1. Create a new uni-app (Vue 3) project in HBuilder X.
2. Go to the [Plugin Marketplace](https://ext.dcloud.net.cn/plugin?id=26088), download the plugin, and import it into HBuilder X.
3. [Configure the SeeYouUI component library](/en/config)

## Install via NPM

To use the same release as the starter in an existing project, run one of these commands in the project root.

::: code-group

```sh [npm]
npm install --save-exact see-u-ui@1.3.3
```

```sh [cnpm]
cnpm install --save-exact see-u-ui@1.3.3
```

```sh [yarn]
yarn add --exact see-u-ui@1.3.3
```

```sh [pnpm]
pnpm add --save-exact see-u-ui@1.3.3
```

:::

### Install SCSS

SeeYouUI uses SCSS. In HBuilderX, install the [SCSS plugin](https://ext.dcloud.net.cn/plugin?id=2046). In a CLI project, check your existing Sass setup first. The commands below use the versions in `see-u-ui-cli`. Install `sass-loader` only if your build uses that loader.

::: code-group

```sh [npm]
npm i sass@1.63.2 -D
npm i sass-loader@10.4.1 -D
```

```sh [cnpm]
cnpm i sass@1.63.2 -D
cnpm i sass-loader@10.4.1 -D
```

```sh [yarn]
yarn add sass@1.63.2 -D
yarn add sass-loader@10.4.1 -D
```

```sh [pnpm]
pnpm add sass@1.63.2 -D
pnpm add sass-loader@10.4.1 -D
```

:::

## Configuration

With npm, import the theme once in the global `<style>` block of `App.vue`. Keep `uni.scss` for variables.

```vue
<style lang="scss">
@import "see-u-ui/src/theme.scss";
</style>
```

Merge the following easycom rules into `pages.json`. Keep the five specific rules above the general rule. The GoodsAction rules require a build that includes this component.

```json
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

For WeChat Mini Programs, use easycom for on-demand loading and skip the full registration. If you use npm 1.3.3, check the [CountDown and global skeleton compatibility notes](/en/config#npm-133). The starter already provides the skeleton hook at `@/utils/hooks/useSkeletonGlobal.ts`.

See [Configuration](/en/config) for other installation methods, then try [Quick Start](/en/quick-start).
