---
layout: doc
title: MCP Integration
description: Let AI assistants query SeeYouUI component APIs in real time via MCP
iframeSrc: /pages/index/index
---

# MCP Integration

> Use [Cursor](https://www.cursor.com/), [Claude Code](https://docs.anthropic.com/en/docs/claude-code/overview) or another MCP client to look up component APIs and examples.

## Why MCP

When building a form, you may only need the props and event arguments for `see-input`. The [MCP](https://modelcontextprotocol.io/) server reads a local copy of the component registry and returns the requested component. For a library overview, use [LLMs.txt](./llms).

## Provided Tools

| Tool | Input | Purpose |
| --- | --- | --- |
| `list_components` | `category?` | List all components (filterable by group), returns tag / title / description |
| `get_component_api` | `tag` | Props, events with template bindings and argument types, and slots |
| `get_component_examples` | `tag` | Usage examples |

The `events[].bind` field gives the binding to use in a template. For example, `onChange` maps to `@on-change` and the Button component’s `click` maps to `@click`. The `emit` field preserves the original event name and `payload` describes the arguments.

## Integration

The examples below pin the [published npm package](https://www.npmjs.com/package/see-u-ui-mcp) to `1.3.3`. To use the development registry, follow the Git instructions below.

### Cursor

Edit `~/.cursor/mcp.json` (or project-level `.cursor/mcp.json`):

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

Or manually write to project-level `.mcp.json` / user-level `~/.claude.json`, same structure as Cursor's `mcpServers` above.

### Git source

To use the development registry, clone [see-u-ui-mcp](https://github.com/seeyouui/see-u-ui-mcp) and install its locked dependencies.

```sh
git clone https://github.com/seeyouui/see-u-ui-mcp.git
cd see-u-ui-mcp
pnpm install --frozen-lockfile
```

In the MCP client, set `command` to `node` and pass the absolute path to the cloned `index.mjs` as the only argument. The current source requires Node.js 22.12.0 or later. For the npm release, check the package's `engines.node` field for the minimum version. Both versions use stdio. The service writes startup information to stderr and reserves stdout for JSON-RPC.

## Data & Version

Run `list_components` without a category and check `total`. Both snapshots report `1.3.3`, even though their coverage differs.

| Server | Components | Event entries |
| --- | ---: | ---: |
| Published `see-u-ui-mcp@1.3.3` | 84 | 148 |
| Current Git source | 213 | 720 |

Counts refer to the MCP registry. Check that your [installed component library](/en/install) contains the component you want to use.

## Real Example

Call `get_component_api` with `{"tag":"see-copy"}`. The Git registry returns the following event entries. The published `1.3.3` server returns an empty `events` array for this component.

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

For example, `@on-success` receives the copied text. See [Copy](/en/components/copy/index) for usage. If a tag is missing, a partial match such as `see-but` suggests `see-button`. Use `list_components` to see all available tags.

## Maintenance

Check out `see-u-ui` and `see-u-ui-mcp` as sibling directories. Run `pnpm ai:gen` in `see-u-ui`, then `pnpm sync` and `pnpm test` in `see-u-ui-mcp`. Restart the local service to load the new snapshot. Publishing to npm is a separate step.
