---
layout: doc
outline: deep
title: AI 总览
titleTemplate: SeeYouUI - AI 总览
description: SeeYouUI 组件库的 AI 友好能力总览
iframeSrc: /pages/index/index
---

# AI 总览

> 用 MCP 查询单个组件，用 `llms.txt` 浏览全库，或在 IDE 中根据组件元数据获取补全提示。

## 数据来源

生成器从组件源码提取属性、事件和插槽，从 `meta.ts` 读取描述和示例，统一写入 `registry.json`。MCP、Agent 规则、两份文本文件和 IDE 补全都使用这份注册表。

各发布包包含各自的快照。[已发布的 npm 包](/install)与当前 Git 源码覆盖的组件和事件可能不同。

## 能力一览

| 能力 | 适合谁 | 怎么用 | 链接 |
| --- | --- | --- | --- |
| 🤖 MCP 服务 | [Cursor](https://www.cursor.com/) / [Claude Code](https://docs.anthropic.com/en/docs/claude-code/overview) 等 | 按需查询单个组件的 API | [MCP 接入](./mcp) |
| 📄 LLMs.txt | 任意大语言模型 | 抓取整站组件 API 概览 | [LLMs.txt](./llms) |
| 📝 Agent 规则 | [Cursor](https://www.cursor.com/) / [Claude Code](https://docs.anthropic.com/en/docs/claude-code/overview) 等 | 项目根规则文件，AI 自动读取 | [Agent 规则](./agents) |
| 💡 IDE 补全 | [JetBrains](https://www.jetbrains.com/) 系 IDE | 自动补全组件标签 / 属性 / 事件 | [IDE 补全](./web-types) |

## 数据流全景

注册表为以下工具和文件提供数据。

```mermaid
flowchart TD
    A["registry.json<br/>SSOT · 213 组件"]
    A --> B["MCP 服务<br/>see-u-ui-mcp · 实时查询"]
    A --> C["llms.txt / llms-full.txt<br/>LLM 抓取"]
    A --> D["AGENTS.md / .cursorrules / CLAUDE.md<br/>Agent 规则"]
    A --> E["web-types.json<br/>IDE 补全"]
```

修改源码或 `meta.ts` 后，在 `see-u-ui` 中运行 `pnpm ai:gen`。然后在 `see-u-ui-mcp` 中依次运行 `pnpm sync` 和 `pnpm test`，重启本地服务以加载新数据。配置方式见 [MCP 接入](./mcp)。

## 覆盖范围

当前 Git 注册表包含 **213 个组件**、**2636 个属性**、**720 个事件**和 **220 个插槽**。不同组件中的同名项分别计数。全部 213 个组件都提供了 `meta.ts`。

生成器会展开 `'primary' | 'error' | 'warning'` 等联合类型。生成报告 `report.json` 会列出缺失的元数据、解析错误，以及未检测到属性或 Vue 文件的组件。

## 从哪开始

- 想让 AI 助手在写代码时实时查组件？看 [MCP 接入](./mcp)
- 想让大模型一次性了解全库？看 [LLMs.txt](./llms)
- 想让 AI 打开项目就懂 SeeYouUI 约定？看 [Agent 规则](./agents)
- 想在 IDE 里自动补全？看 [IDE 补全](./web-types)
