---
layout: doc
outline: deep
title: 贡献指南
titleTemplate: SeeYouUI - 贡献指南
description: SeeYouUI 组件库 贡献指南
iframeSrc: /pages/index/index
---

# 贡献指南

> 感谢您愿意为 SeeYouUI 贡献自己的力量，请你在提 Issue 或者 PullRequest 之前花几分钟来阅读一遍这篇指南。

## 分支管理

请从所改仓库的 `main` 分支创建工作分支，并向 `main` 提交 Pull Request。涉及多个仓库时，请互相链接相关 PR 并列出验证步骤。

## 新增功能

建议先通过 Issue 说明使用场景和预期 API。新增组件时，请一并提供可运行的示例、测试和中英文文档。

## 关于 Bugs

请注明运行平台、组件库版本或 Git 提交、复现步骤、预期结果和实际表现。附上最小复现示例，方便维护者验证修复。

## 第一次贡献

如果你还不清楚怎么在 GitHub 上提 Pull Request ，可以阅读下面这篇文章来学习：[如何优雅地在 GitHub 上贡献代码](https://gmhlovedm.github.io/blog/2-github-pr/zh_CN)

## 我们的开发流程

组件源码统一维护在 [see-u-ui](https://github.com/seeyouui/see-u-ui) 的 `uni_modules/see-u-ui` 中。CLI 仓库的 `src` 和 npm 打包仓库的 `upstream` 都是 Git 子模块，各自通过 gitlink 固定主库提交。拉取包含新指针的更新后，请在对应仓库执行 `git submodule update --init --recursive`。

首次检出时，在计划存放这些仓库的父目录中执行以下命令。

```sh
git clone --recurse-submodules https://github.com/seeyouui/see-u-ui-cli.git
git clone --recurse-submodules https://github.com/seeyouui/see-u-ui-npm.git

cd see-u-ui-cli
pnpm install --frozen-lockfile
pnpm build:h5
pnpm build:mp-weixin

cd ../see-u-ui-npm
pnpm install --frozen-lockfile
pnpm build
pnpm pack
```

npm 构建会从固定版本的源码生成 `src`，再将构建产物和类型声明写入 `dist`。`pnpm pack` 生成本地压缩包。发布到 npm 或 DCloud 插件市场是独立的发布步骤。

- 在 [see-u-ui-project](https://github.com/seeyouui/see-u-ui-project) 中执行 `npm ci`，安装锁文件指定的已发布版本。
- 在 [see-u-ui-doc](https://github.com/seeyouui/see-u-ui-doc) 中执行 `pnpm install --frozen-lockfile` 和 `pnpm docs:build`。
- 将 [see-u-ui-mcp](https://github.com/seeyouui/see-u-ui-mcp) 与 `see-u-ui` 放在同级目录。主库重新生成注册表后，在 MCP 仓库依次执行 `pnpm install --frozen-lockfile`、`pnpm sync` 和 `pnpm test`。

## 本地检查

提交 PR 前请在 [see-u-ui](https://github.com/seeyouui/see-u-ui) 仓库根目录运行以下检查，CI 也会对每个 PR 自动执行：

```bash
pnpm install --frozen-lockfile
pnpm lint:check     # ESLint
pnpm format:check   # Prettier
pnpm typecheck      # vue-tsc (uni_modules/see-u-ui library)
pnpm typecheck:all  # 页面和测试
pnpm test:run       # 单元测试（H5 条件编译分支）
pnpm test:mp        # 微信小程序条件编译分支用例（tests/mp）
pnpm ai:check       # 修改组件 props / meta 后，确认 registry / web-types / llms 等 AI 产物已重新生成
```

修改组件 API 时，请同步更新组件元数据与中英文文档。在主库中先运行 `pnpm ai:gen`，核对生成结果后再执行 `pnpm ai:check`，并同步 MCP 注册表。

## 加入社区

如果你的贡献度足够高，并且希望和 SeeYouUI 团队一起参与维护工作，你可以[申请成为社区协作者](mailto:GmhLovEDM@gmail.com)。

你也可以在 [关于我们](./about.md) 中了解当前的主要协作者。
