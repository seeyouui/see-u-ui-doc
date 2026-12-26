---
layout: doc
outline: deep
title: IDE Completion
titleTemplate: SeeYouUI - IDE Completion
description: SeeYouUI ships web-types.json for JetBrains IDE autocomplete
iframeSrc: /pages/index/index
---

# IDE Completion

> [JetBrains](https://www.jetbrains.com/) IDEs such as WebStorm and IntelliJ IDEA can use `web-types.json` to suggest component tags, props and events.

## What is web-types

[Web Types](https://github.com/JetBrains/web-types) describes component APIs for IDEs. SeeYouUI generates `web-types.json` from `registry.json`. A package can point to this file with the `web-types` field in its `package.json`.

## Coverage

| Source | Tags | Props | Events | Slots |
| --- | ---: | ---: | ---: | ---: |
| Current Git source | 213 | 2,636 | 720 | 220 |
| Published `see-u-ui@1.3.3` | 84 | 959 | 149 | 124 |

These counts come from each version’s `web-types.json`. The [MCP server](./mcp) ships a separate registry.

## How to Use

Check the installation path before troubleshooting IDE completion.

- **Git source**. The package in `uni_modules/see-u-ui` declares `"web-types": "./web-types.json"`. The current [npm build project](https://github.com/seeyouui/see-u-ui-npm) declares `"web-types": "./src/web-types.json"` at the package root.
- **Published `see-u-ui@1.3.3`**. The file is at `node_modules/see-u-ui/src/web-types.json`. Only the nested `src/package.json` declares it. The root package manifest has no `web-types` field, so installing this version alone may leave completion unavailable.

To check completion, type `<see-` in a Vue template. Select `<see-button>` and inspect the suggested values for `type`, such as `primary` or `warning`. For the supported values in your installation, see [Button](/en/components/button/index) and the installed metadata.
