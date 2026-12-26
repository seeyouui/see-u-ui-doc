---
layout: doc
outline: deep
title: LLMs.txt
titleTemplate: SeeYouUI - LLMs.txt
description: SeeYouUI's llms.txt protocol files for LLM crawling
iframeSrc: /pages/index/index
---

# LLMs.txt

> Follows the [llms.txt standard](https://llmstxt.org/) - let LLMs crawl the entire SeeYouUI component API in one shot.

## What is llms.txt

[llms.txt](https://llmstxt.org/) is a crawl protocol designed for LLMs: place a `llms.txt` at the site root, and an LLM can fetch a structured content index instead of parsing HTML pages built for humans.

SeeYouUI provides two files:

| File | URL | Content |
| --- | --- | --- |
| `llms.txt` | [/llms.txt](https://www.seeuui.cn/llms.txt) | Compact index: tag + one-line description + doc link for all 213 components, grouped by category |
| `llms-full.txt` | [/llms-full.txt](https://www.seeuui.cn/llms-full.txt) | Property signatures, emitted events, slots and code examples. A trailing `?` marks an optional prop and `=` introduces its default. |

Both files describe the Git source. The `llms.txt` header includes the version, component count, tag prefix and event binding conventions. Check the count alongside the version. The current Git index has 213 components, while the published `see-u-ui@1.3.3` package has 84 component directories. See [Installation](/en/install) for details.

## How to Use

### Let AI Read It

In an AI assistant with web access (e.g. [Claude](https://claude.com/)), ask it directly:

```
Please read https://www.seeuui.cn/llms-full.txt to learn the SeeYouUI
component library, then build me a login form with see-u-ui.
```

### Add to Your Project

You can also download `llms-full.txt` into your project as AI reference material, or cite it from your agent rule file (SeeYouUI's `AGENTS.md` already points to `llms-full.txt` as the full API source).

## vs. MCP

|  | LLMs.txt | MCP |
| --- | --- | --- |
| Form | Static text file | Runtime service |
| Granularity | Full (all at once) | On demand (per query) |
| Best for | One-shot context loading, global awareness | Precise lookup across turns |
| Context usage | Load the index or the full API text | Request one component’s API or examples |

Use `llms.txt` to find a component by category. For a question about one event, [query MCP](./mcp) for the relevant component. For offline work, keep a copy of `llms-full.txt` alongside your [agent rules](./agents).
