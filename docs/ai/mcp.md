---
layout: doc
title: MCP 接入
description: 通过 MCP 服务让 AI 助手实时查询 SeeYouUI 组件 API
iframeSrc: /pages/index/index
---

# MCP 接入

> 用 [Cursor](https://www.cursor.com/)、[Claude Code](https://docs.anthropic.com/en/docs/claude-code/overview) 等 MCP 客户端按需查询组件 API 和示例。

## 为什么用 MCP

写表单时，可能只需要核对 `see-input` 的属性和事件参数。[MCP](https://modelcontextprotocol.io/) 服务从本地注册表中读取对应组件，只返回这次查询需要的内容。浏览全库时可以使用 [LLMs.txt](./llms)。

## 提供的工具

| 工具 | 入参 | 作用 |
| --- | --- | --- |
| `list_components` | `category?` | 列出全部组件（可按分组过滤），返回 tag / 标题 / 描述 |
| `get_component_api` | `tag` | 查询属性、事件（含模板绑定名和参数类型）及插槽 |
| `get_component_examples` | `tag` | 查询用法示例 |

`events[].bind` 是模板绑定名。比如 `onChange` 对应 `@on-change`，按钮组件的 `click` 对应 `@click`。`emit` 保留原始事件名，`payload` 描述事件参数。

## 接入方式

以下示例使用[已发布的 npm 包](https://www.npmjs.com/package/see-u-ui-mcp)，固定版本为 `1.3.3`。使用开发中的注册表时，请参考下方的 Git 源码接入方式。

### Cursor

编辑 `~/.cursor/mcp.json`（或项目内 `.cursor/mcp.json`）：

```json
{
  "mcpServers": {
    "see-u-ui": {
      "command": "npx",
      "args": ["-y", "see-u-ui-mcp@1.3.3"]
    }
  }
}
```

### Claude Code

```bash
claude mcp add see-u-ui -- npx -y see-u-ui-mcp@1.3.3
```

或手动写入项目级 `.mcp.json` / 用户级 `~/.claude.json`，结构同上 Cursor 的 `mcpServers`。

### Git 源码接入

如需使用开发中的注册表，请克隆 [see-u-ui-mcp](https://github.com/seeyouui/see-u-ui-mcp) 并按锁文件安装依赖。

```sh
git clone https://github.com/seeyouui/see-u-ui-mcp.git
cd see-u-ui-mcp
pnpm install --frozen-lockfile
```

在 MCP 客户端中将 `command` 设为 `node`，将仓库内 `index.mjs` 的绝对路径作为唯一参数传给 `args`。当前源码要求 Node.js 22.12.0 或更高版本。使用 npm 发布版时，最低版本以该包的 `engines.node` 为准。两种方式均使用 stdio，启动信息输出到 stderr，stdout 仅用于 JSON-RPC。

## 数据与版本

调用 `list_components` 时不传分组，查看返回的 `total` 即可核对组件数。以下两个快照的版本号都显示为 `1.3.3`，覆盖范围不同。

| 服务来源 | 组件数 | 事件条目数 |
| --- | ---: | ---: |
| 已发布的 `see-u-ui-mcp@1.3.3` | 84 | 148 |
| 当前 Git 源码 | 213 | 720 |

表中数据来自 MCP 注册表。使用示例前，请确认[项目安装的组件库](/install)包含所需组件。

## 真实调用示例

使用 `{"tag":"see-copy"}` 调用 `get_component_api`。以下是 Git 版响应中的事件字段。已发布的 `1.3.3` 服务查询该组件时返回空的 `events` 数组。

```json
{
  "tag": "see-copy",
  "events": [
    { "bind": "@on-success", "emit": "onSuccess", "payload": "text: string", "description": "复制成功时触发" },
    { "bind": "@on-error", "emit": "onError", "payload": "error: Error", "description": "复制失败时触发" },
    { "bind": "@on-click", "emit": "onClick", "payload": "text: string", "description": "点击时触发（复制前）" }
  ]
}
```

例如，`@on-success` 的参数是已复制的文本，具体用法见[复制组件](/components/copy/index)。标签没有完全匹配时，输入 `see-but` 会得到 `see-button` 等建议。也可通过 `list_components` 查看全部可用标签。

## 维护流程

将 `see-u-ui` 与 `see-u-ui-mcp` 放在同级目录。在 `see-u-ui` 中执行 `pnpm ai:gen`，再到 `see-u-ui-mcp` 中依次执行 `pnpm sync` 和 `pnpm test`。重启本地服务后加载新快照。发布到 npm 需单独操作。
