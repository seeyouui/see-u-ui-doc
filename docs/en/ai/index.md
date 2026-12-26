---
layout: doc
outline: deep
title: AI Overview
titleTemplate: SeeYouUI - AI Overview
description: Overview of SeeYouUI's AI-friendly capabilities
iframeSrc: /pages/index/index
---

# AI Overview

> Look up a single component through MCP, browse the library with `llms.txt` or use the same metadata for IDE completion.

## How it works

The generator reads props, events and slots from component code, and descriptions and examples from `meta.ts`. It stores them in `registry.json`. MCP, agent rules, the two text files and IDE completion all use this registry.

Each distribution includes its own snapshot. A project using the [published npm package](/en/install) may have fewer components or events than the current Git source.

## Capabilities

| Capability | For whom | How | Link |
| --- | --- | --- | --- |
| 🤖 MCP Service | [Cursor](https://www.cursor.com/) / [Claude Code](https://docs.anthropic.com/en/docs/claude-code/overview) etc. | Look up one component at a time | [MCP Integration](./mcp) |
| 📄 LLMs.txt | Any LLM | Crawl the whole component API overview | [LLMs.txt](./llms) |
| 📝 Agent Rules | [Cursor](https://www.cursor.com/) / [Claude Code](https://docs.anthropic.com/en/docs/claude-code/overview) etc. | Root rule files, auto-read by AI | [Agent Rules](./agents) |
| 💡 IDE Completion | [JetBrains](https://www.jetbrains.com/) IDEs | Autocomplete tags / props / events | [IDE Completion](./web-types) |

## Data Flow

The registry feeds these tools and files.

```mermaid
flowchart TD
    A["registry.json<br/>SSOT · 213 components"]
    A --> B["MCP Service<br/>see-u-ui-mcp · query on demand"]
    A --> C["llms.txt / llms-full.txt<br/>LLM crawl"]
    A --> D["AGENTS.md / .cursorrules / CLAUDE.md<br/>Agent rules"]
    A --> E["web-types.json<br/>IDE completion"]
```

After editing the source or `meta.ts`, run `pnpm ai:gen` in `see-u-ui`. In `see-u-ui-mcp`, run `pnpm sync` and `pnpm test`, then restart the local service to load the new data. See [MCP Integration](./mcp) for setup.

## Coverage

The current Git registry contains **213 components**, **2,636 props**, **720 events** and **220 slots**. Counts include repeated names across components. All 213 components have a `meta.ts` file.

The generator expands union types such as `'primary' | 'error' | 'warning'`. Its `report.json` lists missing metadata, parsing errors and components without detected props or Vue files.

## Where to Start

- Want AI to query components live while coding? See [MCP Integration](./mcp)
- Want an LLM to understand the whole library at once? See [LLMs.txt](./llms)
- Want AI to know SeeYouUI conventions on project open? See [Agent Rules](./agents)
- Want IDE autocomplete? See [IDE Completion](./web-types)
