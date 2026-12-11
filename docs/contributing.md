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

我们长期维护 master，feature 和 dev 这三个分支。如果你要修一个 bug，请发 PullRequest 到 `dev` 分支，如果你要提一个增加新功能的 PullRequest，那么请基于 `feature` 分支来做，每月末我们会合并 `feature` 到 `master`，并发布至 Dcloud 和 npm。

## 新增功能

如果你有改进我们现有组件或新增组件的想法，请新建一个新功能的 Issue，并且在 `feature` 分支开发。

## 关于 Bugs

如果你想要你发现的 bug 被快速解决，最好的办法就是提交 Issue，我们会尽快修复，

请确保你的 bug 是可以复现的，并且提供尽可能多的代码和截图，这样我们才能更快地找到问题所在。

**_如果你有能力，也可以直接在 `dev` 分支下提 PullRequest，这样可以加速修复过程。_**

## 第一次贡献

如果你还不清楚怎么在 GitHub 上提 Pull Request ，可以阅读下面这篇文章来学习：[如何优雅地在 GitHub 上贡献代码](https://gmhlovedm.github.io/blog/2-github-pr/zh_CN)

## 我们的开发流程

```mermaid
graph TD
  see-u-ui:main提交 --> GmhLovEDM手动review --> 发布至Dcloud
  see-u-ui:main提交 --> 自动同步至see-u-ui-npm仓库 --> GmhLovEDM手动review --> 发布至NPM --> 自动更新see-u-ui-project仓库
  see-u-ui:main提交 --> 自动同步至see-u-ui-cli仓库 --> 自动部署演示项目至seeuui.cn
  see-u-ui-doc:main提交 --> 自动部署演示项目至seeuui.cn

  style 自动同步至see-u-ui-npm仓库 white-space:nowrap
  style 自动更新see-u-ui-project仓库 white-space:nowrap
```

<!-- click 自动同步至see-u-ui-npm仓库 "https://www.npmjs.com/package/see-u-ui" _blank
click 自动更新see-u-ui-project仓库 "https://github.com/seeyouui/see-u-ui-project" _blank -->

## 本地检查

提交 PR 前请在 [see-u-ui](https://github.com/seeyouui/see-u-ui) 仓库根目录运行以下检查，CI 也会对每个 PR 自动执行：

```bash
pnpm install --frozen-lockfile
pnpm lint:check     # ESLint
pnpm format:check   # Prettier
pnpm typecheck      # vue-tsc (uni_modules/see-u-ui library)
pnpm test:run       # 单元测试（H5 条件编译分支）
pnpm test:mp        # 微信小程序条件编译分支用例（tests/mp）
pnpm ai:check       # 修改组件 props / meta 后，确认 registry / web-types / llms 等 AI 产物已重新生成
```

修改了组件 API 时，请同步更新本文档站对应的中英文组件文档。

## 加入社区

如果你的贡献度足够高，并且希望和 SeeYouUI 团队一起参与维护工作，你可以[申请成为社区协作者](mailto:GmhLovEDM@gmail.com)。

你也可以在 [关于我们](./about.md) 中了解当前的主要协作者。
