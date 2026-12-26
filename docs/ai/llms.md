---
layout: doc
outline: deep
title: LLMs.txt
titleTemplate: SeeYouUI - LLMs.txt
description: SeeYouUI 提供的 llms.txt 协议文件，让大语言模型抓取整站组件 API
iframeSrc: /pages/index/index
---

# LLMs.txt

> 遵循 [llms.txt 标准](https://llmstxt.org/)，让大语言模型一键抓取 SeeYouUI 全部组件 API。

## 什么是 llms.txt

[llms.txt](https://llmstxt.org/) 是一个为 LLM 设计的抓取协议：在网站根目录放一份 `llms.txt`，大模型访问时就能拿到结构化的内容索引，而不必去解析为人类设计的 HTML 页面。

SeeYouUI 提供两个文件：

| 文件 | 地址 | 内容 |
| --- | --- | --- |
| `llms.txt` | [/llms.txt](https://www.seeuui.cn/llms.txt) | 精简索引：213 个组件的 tag + 一句话描述 + 文档链接，按分组组织 |
| `llms-full.txt` | [/llms-full.txt](https://www.seeuui.cn/llms-full.txt) | 每个组件的属性签名、事件、插槽和示例代码。属性名带 `?` 表示可选，`=` 后为默认值。 |

这两份文件对应 Git 源码。`llms.txt` 文件头列出了版本、组件数、标签前缀和事件绑定约定。核对版本时请同时查看组件数。当前 Git 索引包含 213 个组件，已发布的 `see-u-ui@1.3.3` 包内有 84 个组件目录，差异见[安装指南](/install)。

## 怎么用

### 让 AI 读取

在支持联网的 AI 助手（如 [Claude](https://claude.com/)）里，直接让它访问：

```
请阅读 https://www.seeuui.cn/llms-full.txt 了解 SeeYouUI 组件库，
然后帮我用 see-u-ui 写一个登录表单
```

### 配置到项目

也可以把 `llms-full.txt` 下载到项目里，作为 AI 的参考资料，或在 Agent 规则文件里引用它（SeeYouUI 的 `AGENTS.md` 已指向 `llms-full.txt` 作为完整 API 来源）。

## 与 MCP 的区别

|  | LLMs.txt | MCP |
| --- | --- | --- |
| 形式 | 静态文本文件 | 运行时服务 |
| 粒度 | 全量（一次给全部） | 按需（查哪个给哪个） |
| 适合 | 一次性灌入上下文，建立全局认知 | 多轮对话中精准查证 |
| 上下文用量 | 取决于读取索引还是完整 API 文件 | 可只查询单个组件的 API 或示例 |

按分类查找组件时，先读 `llms.txt`。核对某个事件的参数时，可通过 [MCP](./mcp) 查询对应组件。离线使用时，可将 `llms-full.txt` 与 [Agent 规则](./agents) 一同保存在项目中。
