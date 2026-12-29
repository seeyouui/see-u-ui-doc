---
layout: doc
title: 安装
description: SeeYouUI 组件库 安装
iframeSrc: /pages/index/index
---

# 安装

新项目可以直接使用[项目模板](https://github.com/seeyouui/see-u-ui-project)。克隆后按 `package-lock.json` 安装依赖，再用 HBuilderX 打开 `see-u-ui-project`。

```sh
git clone https://github.com/seeyouui/see-u-ui-project.git
cd see-u-ui-project
npm ci
```

模板锁定已发布的 `see-u-ui@1.3.3`，包内有 **84 个组件目录**。[Git 源码](https://github.com/seeyouui/see-u-ui/tree/main/uni_modules/see-u-ui)有 **213 个组件目录**。如需 `see-goods-action`、`see-auto-complete` 等组件，请将源码中的 `uni_modules/see-u-ui` 整个目录复制到项目的对应位置，并按 [uni_modules 方式配置](/config)。

## TypeScript 版本

使用 [CLI 源码](https://github.com/seeyouui/see-u-ui-cli) 时，执行 `pnpm install --frozen-lockfile` 后运行 `pnpm type-check`。锁文件使用 Vue 3.5.25 和 TypeScript 5.4.5，检查范围包含依赖声明。若旧项目在 Vue 声明中提示找不到 `NoInfer` 或 `ToggleEvent`，请先确认命令行和编辑器都使用工作区的 TypeScript 版本。

从 Git 源码构建的 npm 包使用项目自身的 `File` 类型。该包已在 Vue 3.5.25 下通过 TypeScript 5.4.5 和 5.9.3 的严格声明检查。

模板锁定的发布版 1.3.3 尚未包含这些修复。搭配 Vue 3.5.25 和 TypeScript 5.9.3 时，Checkbox 和 Radio 的声明仍会触发 `TS2344`。需要严格检查的项目可按 [npm 构建仓库](https://github.com/seeyouui/see-u-ui-npm) 的说明从源码打包验证。

## 以 Dcloud 插件方式安装（推荐）

1. 在 HBuilder X 新建 uniapp（vue3）项目。
2. 进入 [插件市场](https://ext.dcloud.net.cn/plugin?id=26088) ，点击下载插件并导入 HBuilder X。
3. [配置 SeeYouUI 组件库](./config.md)

## 以 NPM 方式安装

已有项目如需使用与模板相同的版本，请在项目根目录按包管理器选择一条命令。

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

### 安装 SCSS

SeeYouUI 使用 SCSS。HBuilderX 项目请安装 [SCSS 插件](https://ext.dcloud.net.cn/plugin?id=2046)。CLI 项目如已支持 Sass，可跳过这一步。以下命令沿用 `see-u-ui-cli` 的依赖版本，仅在构建工具使用 `sass-loader` 时安装对应的加载器。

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

## 配置

npm 安装后，在 `App.vue` 的全局样式块中引入一次主题。`uni.scss` 仅保留变量。

```vue
<style lang="scss">
@import "see-u-ui/src/theme.scss";
</style>
```

将以下 easycom 配置合并到 `pages.json`，保留已有页面。五条精确规则放在通用规则之前。商品导航的两条规则需要所用版本包含该组件。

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

微信小程序请通过 easycom 按需加载，跳过全量注册。使用 npm 1.3.3 时，请查看[倒计时和全局骨架屏兼容配置](/config#npm-133)。模板已提供 `@/utils/hooks/useSkeletonGlobal.ts` 兼容文件。

其他接入方式请参阅[配置](/config)。完成配置后，可继续查看[快速上手](/quick-start)。
